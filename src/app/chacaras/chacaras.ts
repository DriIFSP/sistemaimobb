import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-chacaras',
  imports: [],
  templateUrl: './chacaras.html',
  styleUrl: './chacaras.scss',
})


export class Chacaras {
  @Input() lista: any[] = [];

  maisDetalhes(item: any) {
    alert(`Imóvel: ${item.titulo}\nDescrição: ${item.descricao}\n${item.detalhes}`);
  }

}

