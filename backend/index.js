import express from "express";
import cors from "cors";
import sql from "mssql";
import "dotenv/config";

const app = express();
app.use(cors());
app.use(express.json());

const cfg = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_NAME,
  options: { trustServerCertificate: true }
};
async function pool(){ return sql.connect(cfg); }

// login: acepta /auth/entrar y /api/auth/entrar
app.post(["/auth/entrar", "/api/auth/entrar"], async (req, res) => {
  try {
    const { usuario_o_correo, clave } = req.body;
    const p = await pool();
    const r = await p.request()
      .input("u", sql.VarChar, usuario_o_correo)
      .input("c", sql.VarChar, clave)
      .query(`SELECT id FROM dbo.usuarios
              WHERE (nombre_usuario=@u OR correo=@u) AND contrasena=@c`);
    if (r.recordset.length) return res.json({ ok:true, mensaje:"Acceso permitido" });
    return res.status(401).json({ ok:false, mensaje:"Datos inválidos" });
  } catch(e){ return res.status(500).json({ ok:false, mensaje:"Fallo interno" }); }
});

// alta: acepta /usuarios/alta y /api/usuarios/alta
app.post(["/usuarios/alta", "/api/usuarios/alta"], async (req, res) => {
  try {
    const { nombre, nombre_usuario, apellido, correo, contrasena, dpi, fecha_nacimiento } = req.body;
    const p = await pool();
    await p.request()
      .input("nombre", sql.VarChar, nombre)
      .input("nombre_usuario", sql.VarChar, nombre_usuario)
      .input("apellido", sql.VarChar, apellido)
      .input("correo", sql.VarChar, correo)
      .input("contrasena", sql.VarChar, contrasena)
      .input("dpi", sql.VarChar, dpi)
      .input("fecha_nacimiento", sql.Date, fecha_nacimiento)
      .query(`INSERT INTO dbo.usuarios
              (nombre, nombre_usuario, apellido, correo, contrasena, dpi, fecha_nacimiento)
              VALUES (@nombre, @nombre_usuario, @apellido, @correo, @contrasena, @dpi, @fecha_nacimiento)`);
    return res.status(201).json({ ok:true, mensaje:"Alta realizada" });
  } catch(e){
    if (e.number === 2627) return res.status(400).json({ ok:false, mensaje:"Usuario o correo en uso" });
    return res.status(500).json({ ok:false, mensaje:"Fallo interno" });
  }
});

const PORT = process.env.PORT || 4030;
app.listen(PORT, ()=> console.log(`API Sergio http://localhost:${PORT}`));
