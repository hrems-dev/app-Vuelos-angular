import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReservaVueloComponent } from './vuelos/ui/reserva-vuelo/reserva-vuelo.component';
import { BuscarReservaComponent } from './vuelos/ui/buscar-reserva/buscar-reserva.component';
import { ListaReservasPageComponent } from './vuelos/ui/buscar-reserva/lista-reservas-page.component';

export const routes: Routes = [
  { path: '', redirectTo: 'reserva', pathMatch: 'full' },
  { path: 'reserva', component: ReservaVueloComponent },
  { path: 'buscar-reserva', component: BuscarReservaComponent },
  { path: 'lista-reservas', component: ListaReservasPageComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
