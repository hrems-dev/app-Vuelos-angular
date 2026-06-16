import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VueloApiService } from '../../data/services/vuelo-api.service';
import { ReservaResponse } from '../../data/models/reserva-response.model';
import { ListaReservasComponent } from './lista-reservas.component';

@Component({
  selector: 'app-lista-reservas-page',
  standalone: true,
  imports: [CommonModule, ListaReservasComponent],
  template: `
    <div class="pagina-lista-reservas">
      <header class="lista-header-page">
        <h1>Lista de reservas</h1>
        <p>Consulta todas las reservas registradas en el sistema.</p>
      </header>
      <app-lista-reservas [reservas]="reservas"></app-lista-reservas>
    </div>
  `,
  styles: [
    `
      .pagina-lista-reservas {
        max-width: 980px;
        margin: 0 auto;
        padding: 24px 16px;
      }

      .lista-header-page {
        margin-bottom: 24px;
      }

      .lista-header-page h1 {
        margin: 0;
        font-size: 1.75rem;
      }

      .lista-header-page p {
        margin: 8px 0 0;
        color: #475569;
        font-size: 0.95rem;
      }
    `,
  ],
})
export class ListaReservasPageComponent implements OnInit {
  reservas: ReservaResponse[] = [];

  constructor(private readonly api: VueloApiService) {}

  ngOnInit() {
    this.api.getReservas().subscribe({
      next: (reservas: ReservaResponse[]) => {
        this.reservas = [...reservas].sort(
          (a, b) => new Date(b.creado).getTime() - new Date(a.creado).getTime(),
        );
      },
      error: () => {
        this.reservas = [];
      },
    });
  }
}
