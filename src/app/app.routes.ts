import { Routes } from '@angular/router';
import { FormularzZadania } from './formularz-zadania/formularz-zadania';
import { Kategorie } from './kategorie/kategorie';
import { ListaZadan } from './lista-zadan/lista-zadan';
import { SzczegolyZadania } from './szczegoly-zadania/szczegoly-zadania';

export const routes: Routes = [
  { path: '', redirectTo: 'zadania', pathMatch: 'full' },
  { path: 'zadania', component: ListaZadan },
  { path: 'zadania/nowe', component: FormularzZadania },
  { path: 'zadania/:id', component: SzczegolyZadania },
  { path: 'zadania/:id/edytuj', component: FormularzZadania },
  { path: 'kategorie', component: Kategorie },
  { path: '**', redirectTo: 'zadania' },
];
