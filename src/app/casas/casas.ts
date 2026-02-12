import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-casas',
  imports: [],
  templateUrl: './casas.html',
  styleUrl: './casas.scss',
})


export class Casas {
  @Input() lista: any[] = [];

  maisDetalhes(item: any) {
    alert(`Imóvel: ${item.titulo}\nDescrição: ${item.descricao}\n${item.detalhes}`);
  }

}

