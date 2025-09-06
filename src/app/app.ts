import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  // aqui se cargarn los componentes segun la ruta definida en app.routes.ts
  selector: 'poke-root',
  imports: [RouterOutlet],
  template: `
<main class ="container">
    <router-outlet />
</main>
  `,
  styleUrl: './app.css'
})
export class App {
}
