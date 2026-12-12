import { Kategoria } from './kategoria';

export interface Zadanie {
  id: number;
  tytul: string;
  opis: string;
  termin: Date;
  priorytet: number; // 1 - niski, 2 - średni, 3 - wysoki
  wykonane: boolean;
  kategoria: Kategoria;
}
