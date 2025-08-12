import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
@Injectable({ providedIn: "root" })
export class ApiService {
  constructor(private http: HttpClient) {}
  entrar(payload: { usuario_o_correo: string; clave: string }): Observable<any> {
    return this.http.post("/api/auth/entrar", payload);
  }
  alta(payload: any): Observable<any> {
    return this.http.post("/api/usuarios/alta", payload);
  }
}
