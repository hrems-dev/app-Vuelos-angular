import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReservaVueloComponent } from './vuelos/ui/reserva-vuelo/reserva-vuelo.component';
import { BuscarReservaComponent } from './vuelos/ui/buscar-reserva/buscar-reserva.component';

export const routes: Routes = [
  { path: '', redirectTo: 'reserva', pathMatch: 'full' },
  { path: 'reserva', component: ReservaVueloComponent },
  { path: 'buscar', component: BuscarReservaComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
