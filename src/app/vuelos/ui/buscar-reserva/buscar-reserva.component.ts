import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { VueloApiService } from '../../data/services/vuelo-api.service';
import { ReservaResponse } from '../../data/models/reserva-response.model';

type Estado = 'formulario' | 'cargando' | 'resultado' | 'no-encontrado';

@Component({
  selector: 'app-buscar-reserva',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './buscar-reserva.component.html',
  styleUrls: ['./buscar-reserva.component.css'],
})
export class BuscarReservaComponent implements OnInit {
  documento = '';
  numeroVuelo = '';
  estado: Estado = 'formulario';
  reservas: ReservaResponse[] = [];
  reservaSeleccionada: ReservaResponse | null = null;
  mostrarModal = false;

  constructor(private readonly api: VueloApiService) {}

  ngOnInit() {
    this.actualizarReservas();
  }

  actualizarReservas() {
    this.api.getReservas().subscribe({
      next: (reservas: ReservaResponse[]) => {
        const ordenadas = [...reservas].sort(
          (a: ReservaResponse, b: ReservaResponse) =>
            this.compararFechaCreacion(b, a),
        );
        this.reservas = ordenadas;
      },
      error: () => {
        // Si falla la carga inicial, mantenemos la búsqueda manual.
      },
    });
  }

  buscar() {
    if (!this.documento.trim() || !this.numeroVuelo.trim()) return;
    this.estado = 'cargando';

    this.api
      .buscarReserva(this.documento.trim(), this.numeroVuelo.trim())
      .subscribe({
        next: (res: ReservaResponse) => {
          this.addReserva(res);
          this.reservaSeleccionada = res;
          this.estado = 'resultado';
          this.mostrarModal = true;
        },
        error: (_err: HttpErrorResponse) => {
          this.estado = 'no-encontrado';
        },
      });
  }

  addReserva(reserva: ReservaResponse) {
    const index = this.reservas.findIndex((r) => r.id === reserva.id);
    if (index === -1) {
      this.reservas.unshift(reserva);
    } else {
      this.reservas[index] = reserva;
      this.reservas.sort((a, b) => this.compararFechaCreacion(b, a));
    }
  }

  private compararFechaCreacion(
    a: ReservaResponse,
    b: ReservaResponse,
  ): number {
    const fechaA = new Date(a.creado).getTime();
    const fechaB = new Date(b.creado).getTime();
    return fechaA - fechaB;
  }

  seleccionarReserva(reserva: ReservaResponse) {
    this.reservaSeleccionada = reserva;
    this.estado = 'resultado';
  }

  obtenerTextoVuelo(reserva: ReservaResponse): string {
    const vuelo = reserva.vuelo as any;
    if (typeof vuelo === 'object' && vuelo !== null) {
      return `${vuelo.numero ?? ''} • ${vuelo.origen ?? ''} → ${vuelo.destino ?? ''}`.trim();
    }
    return String(vuelo);
  }

  obtenerDocumentoPrincipal(reserva: ReservaResponse): string {
    return reserva.pasajeros?.[0]?.documento ?? 'N/A';
  }

  obtenerClientePrincipal(reserva: ReservaResponse): string {
    return reserva.pasajeros?.[0]?.nombre ?? 'Desconocido';
  }

  nuevaBusqueda() {
    this.estado = 'formulario';
    this.reservaSeleccionada = null;
    this.documento = '';
    this.numeroVuelo = '';
  }

  get diasRestantes(): number {
    if (!this.reservaSeleccionada) return 0;
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const salida = new Date(this.reservaSeleccionada.vuelo.fecha_salida);
    salida.setHours(0, 0, 0, 0);
    const diff = salida.getTime() - hoy.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  get alertaColor(): string {
    const dias = this.diasRestantes;
    if (dias < 0) return 'pasado';
    if (dias <= 3) return 'urgente';
    if (dias <= 7) return 'proximo';
    return 'normal';
  }

  get alertaTexto(): string {
    const dias = this.diasRestantes;
    if (dias < 0) return `El vuelo fue hace ${Math.abs(dias)} día(s)`;
    if (dias === 0) return '¡El vuelo es HOY!';
    if (dias === 1) return 'El vuelo es MAÑANA';
    return `Faltan ${dias} días para el vuelo`;
  }

  formatFecha(iso: string): string {
    return new Date(iso).toLocaleString('es-PE', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  }
}
