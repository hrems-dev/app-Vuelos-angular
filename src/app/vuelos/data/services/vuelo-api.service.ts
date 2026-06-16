import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Vuelo } from '../models/vuelo.model';
import { Equipaje } from '../models/equipaje.model';
import { ReservaRequest } from '../models/reserva-request.model';
import { ReservaResponse } from '../models/reserva-response.model';

@Injectable({ providedIn: 'root' })
export class VueloApiService {
  private base = 'https://vuelos-api.multicomp.pe/api';

  constructor(private readonly http: HttpClient) {}

  getVuelos(order?: 'numero' | 'fecha'): Observable<Vuelo[]> {
    let params = new HttpParams();
    if (order) {
      params = params.set('order', order);
    }
    return this.http.get<Vuelo[]>(`${this.base}/vuelos/`, { params });
  }

  getEquipajes(): Observable<Equipaje[]> {
    return this.http.get<Equipaje[]>(`${this.base}/equipajes/`);
  }

  getReservas(): Observable<ReservaResponse[]> {
    return this.http.get<ReservaResponse[]>(`${this.base}/reservas/`);
  }

  crearReserva(reserva: ReservaRequest): Observable<ReservaResponse> {
    return this.http.post<ReservaResponse>(`${this.base}/reservas/`, reserva);
  }

  buscarReserva(
    documento: string,
    numero_vuelo: string,
  ): Observable<ReservaResponse> {
    const params = new HttpParams()
      .set('documento', documento)
      .set('numero_vuelo', numero_vuelo);
    return this.http.get<ReservaResponse>(`${this.base}/reservas/buscar/`, {
      params,
    });
  }
}
