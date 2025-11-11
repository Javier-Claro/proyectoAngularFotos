// galeria-fotos/src/app/app.config.ts

import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
// 🛑 CORRECCIÓN: Usamos ReactiveFormsModule del enfoque basado en módulos dentro de importProvidersFrom si el withReactiveFormsModule da problemas de versión.
import { ReactiveFormsModule } from '@angular/forms';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    // Usamos importProvidersFrom para importar módulos que contienen providers.
    // Esto es robusto para módulos clave como ReactiveFormsModule en aplicaciones standalone.
    importProvidersFrom(ReactiveFormsModule), 
  ]
};