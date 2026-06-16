import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReservaResponse } from '../../data/models/reserva-response.model';

@Component({
  selector: 'app-lista-reservas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-reservas.component.html',
  styleUrls: ['./lista-reservas.component.css'],
})
export class ListaReservasComponent {
  @Input() reservas: ReservaResponse[] = [];
  expandedReservaId: number | null = null;

  obtenerTextoVuelo(reserva: ReservaResponse): string {
    const vuelo = reserva.vuelo as any;
    return `${vuelo.numero ?? ''} • ${vuelo.origen ?? ''} → ${vuelo.destino ?? ''}`.trim();
  }

  obtenerClientePrincipal(reserva: ReservaResponse): string {
    return reserva.pasajeros?.[0]?.nombre ?? 'Desconocido';
  }

  obtenerDocumentoPrincipal(reserva: ReservaResponse): string {
    return reserva.pasajeros?.[0]?.documento ?? 'N/A';
  }

  formatFecha(iso: string): string {
    return new Date(iso).toLocaleString('es-PE', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  }

  toggleDetalles(reserva: ReservaResponse) {
    this.expandedReservaId =
      this.expandedReservaId === reserva.id ? null : reserva.id;
  }

  isExpanded(reserva: ReservaResponse): boolean {
    return this.expandedReservaId === reserva.id;
  }
}
