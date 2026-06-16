import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VueloApiService } from '../../data/services/vuelo-api.service';
import { Vuelo } from '../../data/models/vuelo.model';
import { Equipaje } from '../../data/models/equipaje.model';
import { ReservaResponse } from '../../data/models/reserva-response.model';

interface EquipajeSeleccion {
  equipajeId: number;
  cantidad: number;
}

interface PasajeroForm {
  nombre: string;
  documento: string;
  equipajes: EquipajeSeleccion[];
}

type Paso = 'lista' | 'pasajeros' | 'boleta';
type OrdenVuelo = 'numero' | 'fecha';

@Component({
  selector: 'app-reserva-vuelo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reserva-vuelo.component.html',
  styleUrls: ['./reserva-vuelo.component.css']
})
export class ReservaVueloComponent implements OnInit {
  paso: Paso = 'lista';

  // Paso lista
  vuelos: Vuelo[] = [];
  ordenActual: OrdenVuelo = 'numero';
  cargandoVuelos = false;

  // Paso selección
  vueloSeleccionado: Vuelo | null = null;
  cantidadPasajeros = 1;

  // Paso pasajeros
  equipajes: Equipaje[] = [];
  pasajeros: PasajeroForm[] = [];

  // Boleta
  boleta: ReservaResponse | null = null;
  enviando = false;
  errorEnvio = '';

  constructor(private api: VueloApiService) {}

  ngOnInit() {
    this.cargarVuelos();
    this.api.getEquipajes().subscribe(eq => this.equipajes = eq);
  }

  cargarVuelos(order: OrdenVuelo = this.ordenActual) {
    this.ordenActual = order;
    this.cargandoVuelos = true;
    this.api.getVuelos(order).subscribe({
      next: v => { this.vuelos = v; this.cargandoVuelos = false; },
      error: () => { this.cargandoVuelos = false; }
    });
  }

  seleccionarVuelo(vuelo: Vuelo) {
    this.vueloSeleccionado = vuelo;
    this.cantidadPasajeros = 1;
    this.paso = 'pasajeros';
    this.generarPasajeros();
  }

  generarPasajeros() {
    const n = this.cantidadPasajeros;
    // Mantener datos existentes si el usuario ya escribió algo
    while (this.pasajeros.length < n) {
      this.pasajeros.push({ nombre: '', documento: '', equipajes: [] });
    }
    this.pasajeros = this.pasajeros.slice(0, n);
  }

  agregarEquipaje(idx: number) {
    this.pasajeros[idx].equipajes.push({ equipajeId: this.equipajes[0]?.id ?? 0, cantidad: 1 });
  }

  quitarEquipaje(idxPasajero: number, idxEq: number) {
    this.pasajeros[idxPasajero].equipajes.splice(idxEq, 1);
  }

  get totalEstimado(): number {
    if (!this.vueloSeleccionado) return 0;
    const precioVuelo = parseFloat(this.vueloSeleccionado.precio) * this.cantidadPasajeros;
    const costoEquipaje = this.pasajeros.reduce((sum, p) => {
      return sum + p.equipajes.reduce((s, e) => {
        const eq = this.equipajes.find(x => x.id === +e.equipajeId);
        return s + (eq ? parseFloat(eq.costo) * e.cantidad : 0);
      }, 0);
    }, 0);
    return precioVuelo + costoEquipaje;
  }

  confirmarReserva() {
    if (!this.vueloSeleccionado) return;
    this.enviando = true;
    this.errorEnvio = '';
    const payload = {
      vuelo: this.vueloSeleccionado.id,
      pasajeros: this.pasajeros.map(p => ({
        nombre: p.nombre,
        documento: p.documento,
        equipaje: p.equipajes.map(e => ({ equipaje: +e.equipajeId, cantidad: e.cantidad }))
      }))
    };
    this.api.crearReserva(payload).subscribe({
      next: res => {
        this.boleta = res;
        this.paso = 'boleta';
        this.enviando = false;
      },
      error: () => {
        this.errorEnvio = 'Error al crear la reserva. Verifica los datos e intenta de nuevo.';
        this.enviando = false;
      }
    });
  }

  nuevaReserva() {
    this.paso = 'lista';
    this.vueloSeleccionado = null;
    this.pasajeros = [];
    this.boleta = null;
    this.errorEnvio = '';
  }

  volverALista() {
    this.paso = 'lista';
    this.vueloSeleccionado = null;
    this.pasajeros = [];
  }

  getEquipajePorId(id: number): Equipaje | undefined {
    return this.equipajes.find(e => e.id === id);
  }

  formatFecha(iso: string): string {
    return new Date(iso).toLocaleString('es-PE', {
      dateStyle: 'medium', timeStyle: 'short'
    });
  }
}
