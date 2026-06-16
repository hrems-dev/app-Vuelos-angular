import { Routes } from '@angular/router';
import { ReservaVueloComponent } from './vuelos/ui/reserva-vuelo/reserva-vuelo.component';
import { BuscarReservaComponent } from './vuelos/ui/buscar-reserva/buscar-reserva.component';
import { ListaReservasPageComponent } from './vuelos/ui/buscar-reserva/lista-reservas-page.component';

export const routes: Routes = [
  {
    path: 'reserva',
    component: ReservaVueloComponent,
  },
  {
    path: 'buscar-reserva',
    component: BuscarReservaComponent,
  },
  {
    path: 'lista-reservas',
    component: ListaReservasPageComponent,
  },
  {
    path: '',
    redirectTo: 'reserva',
    pathMatch: 'full',
  },
];
