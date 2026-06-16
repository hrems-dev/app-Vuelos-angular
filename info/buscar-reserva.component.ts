import { Component } from '@angular/core';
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
  styleUrls: ['./buscar-reserva.component.css']
})
export class BuscarReservaComponent {
  documento = '';
  numeroVuelo = '';
  estado: Estado = 'formulario';
  reserva: ReservaResponse | null = null;

  constructor(private api: VueloApiService) {}

  buscar() {
    if (!this.documento.trim() || !this.numeroVuelo.trim()) return;
    this.estado = 'cargando';
    this.reserva = null;

    this.api.buscarReserva(this.documento.trim(), this.numeroVuelo.trim()).subscribe({
      next: res => {
        this.reserva = res;
        this.estado = 'resultado';
      },
      error: (err: HttpErrorResponse) => {
        this.estado = err.status === 404 ? 'no-encontrado' : 'no-encontrado';
      }
    });
  }

  nuevaBusqueda() {
    this.estado = 'formulario';
    this.reserva = null;
    this.documento = '';
    this.numeroVuelo = '';
  }

  get diasRestantes(): number {
    if (!this.reserva) return 0;
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const salida = new Date(this.reserva.vuelo.fecha_salida);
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
      dateStyle: 'medium', timeStyle: 'short'
    });
  }
}
