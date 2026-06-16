import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar">
      <span class="brand">✈ Sistema de Vuelos</span>
      <div class="nav-links">
        <a routerLink="/reserva" routerLinkActive="active">Reservar vuelo</a>
        <a routerLink="/buscar-reserva" routerLinkActive="active"
          >Buscar reserva</a
        >
        <a routerLink="/lista-reservas" routerLinkActive="active"
          >Lista de reservas</a
        >
      </div>
    </nav>
    <router-outlet></router-outlet>
  `,
  styles: [
    `
      .navbar {
        background: #1a1a2e;
        color: #fff;
        padding: 14px 32px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
      }
      .brand {
        font-weight: 700;
        font-size: 1.1rem;
        letter-spacing: 0.02em;
      }
      .nav-links {
        display: flex;
        gap: 24px;
      }
      .nav-links a {
        color: #aab4d6;
        text-decoration: none;
        font-size: 0.92rem;
        font-weight: 500;
        padding: 6px 0;
        border-bottom: 2px solid transparent;
        transition: all 0.2s;
      }
      .nav-links a:hover,
      .nav-links a.active {
        color: #fff;
        border-bottom-color: #3a86ff;
      }
    `,
  ],
})
export class AppComponent {}
