import { Vuelo } from './vuelo.model';
import { Equipaje } from './equipaje.model';

export interface EquipajeItem {
  id: number;
  equipaje: Equipaje;
  cantidad: number;
  subtotal: string;
}

export interface PasajeroResponse {
  id: number;
  nombre: string;
  documento: string;
  equipaje: EquipajeItem[];
}

export interface ReservaResponse {
  id: number;
  vuelo: Vuelo;
  total: string;
  creado: string;
  pasajeros: PasajeroResponse[];
}
