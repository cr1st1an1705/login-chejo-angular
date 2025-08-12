import { Component } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { MatCardModule } from "@angular/material/card";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatButtonModule } from "@angular/material/button";
import { MatSnackBar, MatSnackBarModule } from "@angular/material/snack-bar";
import { Router } from "@angular/router";
import { ApiService } from "../../servicios/api.service";

@Component({
  selector: "app-ingreso",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSnackBarModule],
  template: `
  <div class="grid">
    <div class="lado izq">
      <h1>Bienvenido</h1>
      <p>Accede con tu cuenta para continuar.</p>
      <button mat-stroked-button color="primary" (click)="irAlta()">Crear cuenta</button>
    </div>
    <div class="lado der">
      <mat-card class="card">
        <h2>Ingresar</h2>
        <form [formGroup]="frm" (ngSubmit)="enviar()">
          <mat-form-field appearance="outline" class="full">
            <mat-label>Usuario o correo</mat-label>
            <input matInput formControlName="usuario_o_correo">
          </mat-form-field>
          <mat-form-field appearance="outline" class="full">
            <mat-label>Clave</mat-label>
            <input matInput type="password" formControlName="clave">
          </mat-form-field>
          <button mat-raised-button color="primary" class="full" type="submit">Acceder</button>
        </form>
      </mat-card>
    </div>
  </div>
  `,
  styles: [`
    .grid { display:grid; grid-template-columns: 1fr 1fr; min-height: calc(100vh - 64px); }
    .lado { display:flex; align-items:center; justify-content:center; }
    .izq { background: linear-gradient(135deg,#263238,#607D8B); color:#fff; flex-direction:column; gap:16px; }
    .der { background:#ECEFF1; }
    .card { width: 420px; padding: 16px; }
    .full { width:100%; margin-bottom:12px; }
    @media (max-width: 800px){ .grid{ grid-template-columns:1fr; } .izq{ min-height:40vh; } }
  `]
})
export class IngresoComponent {
  frm = this.fb.group({
    usuario_o_correo: ["", Validators.required],
    clave: ["", Validators.required]
  });
  constructor(private fb: FormBuilder, private api: ApiService, private snk: MatSnackBar, private router: Router){}
  enviar(){
    if (this.frm.invalid) return;
    this.api.entrar(this.frm.value as any).subscribe({
      next: _ => this.snk.open("Acceso permitido", "OK", { duration: 2000 }),
      error: _ => this.snk.open("Datos inválidos", "OK", { duration: 2500 })
    });
  }
  irAlta(){ this.router.navigateByUrl("/alta"); }
}
