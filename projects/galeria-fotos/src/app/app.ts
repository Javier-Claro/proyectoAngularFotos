// galeria-fotos/src/app/app.ts

import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router'; // Necesario para <router-outlet> y routerLink

@Component({
  selector: 'app-root',
  standalone: true,
  // Necesita importar RouterOutlet y RouterModule para que las directivas de routing funcionen en app.html
  imports: [RouterOutlet, RouterModule], 
  templateUrl: './app.html',
  styleUrls: ['./app.css'] // O estilos de app.css si lo usas
})
export class AppComponent {
  // AppComponent no necesita lógica adicional para este ejercicio
}