import { Component } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { MatCardModule } from "@angular/material/card";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatButtonModule } from "@angular/material/button";
import { MatSnackBar, MatSnackBarModule } from "@angular/material/snack-bar";
import { ApiService } from "../../servicios/api.service";

@Component({
  selector: "app-alta",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSnackBarModule],
  template: `
  <div class="wrap">
    <mat-card class="card">
      <h2>Crear cuenta</h2>
      <form [formGroup]="frm" (ngSubmit)="crear()">
        <div class="grid">
          <mat-form-field appearance="outline"><mat-label>Nombre</mat-label><input matInput formControlName="nombre"></mat-form-field>
          <mat-form-field appearance="outline"><mat-label>Usuario</mat-label><input matInput formControlName="nombre_usuario"></mat-form-field>
          <mat-form-field appearance="outline"><mat-label>Correo</mat-label><input matInput type="email" formControlName="correo"></mat-form-field>

          <mat-form-field appearance="outline"><mat-label>Apellido</mat-label><input matInput formControlName="apellido"></mat-form-field>
          <mat-form-field appearance="outline"><mat-label>DPI</mat-label><input matInput formControlName="dpi"></mat-form-field>
          <mat-form-field appearance="outline"><mat-label>Fecha de nacimiento</mat-label><input matInput type="date" formControlName="fecha_nacimiento"></mat-form-field>

          <mat-form-field appearance="outline" class="span2"><mat-label>Contraseña</mat-label><input matInput type="password" formControlName="contrasena"></mat-form-field>
        </div>
        <button mat-raised-button color="primary" class="btn" type="submit">Crear</button>
      </form>
    </mat-card>
  </div>
  `,
  styles: [`
    .wrap { display:flex; justify-content:center; padding:24px; background:#F5F5F5; min-height: calc(100vh - 64px); }
    .card { width: 960px; padding: 16px; }
    .grid { display:grid; gap:12px; grid-template-columns: repeat(3, 1fr); }
    .span2 { grid-column: span 3; }
    .btn { margin-top: 8px; }
    @media (max-width: 900px){ .grid { grid-template-columns: 1fr; } .span2{ grid-column: auto; } .card{ width:100%; } }
  `]
})
export class AltaComponent {
  frm = this.fb.group({
    nombre: ["", Validators.required],
    nombre_usuario: ["", Validators.required],
    correo: ["", [Validators.required, Validators.email]],
    apellido: ["", Validators.required],
    dpi: ["", Validators.required],
    fecha_nacimiento: ["", Validators.required],
    contrasena: ["", Validators.required]
  });
  constructor(private fb: FormBuilder, private api: ApiService, private snk: MatSnackBar){}
  crear(){
    if (this.frm.invalid) return;
    let f = this.frm.value as any;
    let fecha = f.fecha_nacimiento;
    try { fecha = new Date(fecha).toISOString().slice(0,10); } catch {}
    const payload = { ...f, fecha_nacimiento: fecha };
    this.api.alta(payload).subscribe({
      next: _ => this.snk.open("Alta realizada", "OK", { duration: 2000 }),
      error: e => this.snk.open(e?.error?.mensaje || "No se pudo crear", "OK", { duration: 2500 })
    });
  }
}
