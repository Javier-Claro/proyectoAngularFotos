// galeria-fotos/src/app/app.routes.ts

// galeria-fotos/src/app/app.routes.ts

import { Routes } from '@angular/router';
// 🎯 IMPORTANTE: Las rutas apuntan a tus archivos TS sin el sufijo .ts
import { Inicio } from './components/inicio/inicio';
import { Fotos } from './components/fotos/fotos';
import { DetalleComponent } from './components/detalle/detalle';

export const routes: Routes = [
  { path: 'inicio', component: Inicio },
  { path: 'fotos', component: Fotos },
  { path: 'detalle/:id', component: DetalleComponent },
  { path: '', redirectTo: '/inicio', pathMatch: 'full' },
];