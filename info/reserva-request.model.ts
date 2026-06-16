export interface EquipajeRequest {
  equipaje: number;
  cantidad: number;
}

export interface PasajeroRequest {
  nombre: string;
  documento: string;
  equipaje: EquipajeRequest[];
}

export interface ReservaRequest {
  vuelo: number;
  pasajeros: PasajeroRequest[];
}
