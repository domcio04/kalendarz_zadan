import { DatePipe } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { Zadanie } from '../modele/zadanie';
import { ZadaniaService } from '../serwisy/zadania-service';
import { FiltryZadan } from './filtry-zadan/filtry-zadan';
import { ZadanieElement } from './zadanie-element/zadanie-element';

@Component({
  selector: 'app-lista-zadan',
  imports: [DatePipe, FiltryZadan, ZadanieElement],
  templateUrl: './lista-zadan.html',
  styleUrl: './lista-zadan.css',
})
export class ListaZadan implements OnInit {
  zadania = signal<Zadanie[]>([]);

  constructor(private zadaniaService: ZadaniaService) {}

  ngOnInit(): void {
    this.zadaniaService.pobierzWszystkie().subscribe((dane) => this.zadania.set(dane));
  }
}
