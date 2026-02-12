import { Component, OnInit, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Casas } from '../casas/casas';
import { Terrenos } from '../terrenos/terrenos';
import { Chacaras } from '../chacaras/chacaras';

interface Imoveis {
  id: number;
  tipo: 'casas' | 'terrenos' | 'chacaras';
  foto: string;
  titulo: string;
  descricao: string;
  detalhes: string;
}


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Casas, Terrenos, Chacaras],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})

export class Home implements OnInit {

  // Um signal
  imoveis = signal<Imoveis[]>([]);

  // categoria selecionada
  categoria = signal<'casas' | 'terrenos' | 'chacaras'>('casas');

  // filtros reativos
  casas = computed(() =>
    this.imoveis().filter(i => i.tipo === 'casas')
  );

  // filtros reativos
  terrenos = computed(() =>
    this.imoveis().filter(i => i.tipo === 'terrenos')
  );

  chacaras = computed(() =>
    this.imoveis().filter(i => i.tipo === 'chacaras')
  );

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.http.get<Imoveis[]>('/data/dados.json')
      .subscribe(data => {
        this.imoveis.set(data ?? []);
      });
  }

  trocar(tipo: 'casas' | 'terrenos' | 'chacaras') {
    this.categoria.set(tipo);
  }


}
