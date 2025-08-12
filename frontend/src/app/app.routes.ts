import { Routes } from "@angular/router";
import { IngresoComponent } from "./paginas/ingreso/ingreso.component";
import { AltaComponent } from "./paginas/alta/alta.component";
export const routes: Routes = [
  { path: "", component: IngresoComponent },
  { path: "alta", component: AltaComponent },
  { path: "**", redirectTo: "" }
];
