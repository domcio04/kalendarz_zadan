import { Zadanie } from './zadanie';

export interface Kalendarz {
  id: number;
  nazwa: string;
  dataUtworzenia: Date;
  zadania: Zadanie[];
}
