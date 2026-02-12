import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-terrenos',
  imports: [],
  templateUrl: './terrenos.html',
  styleUrl: './terrenos.scss',
})

export class Terrenos {
  @Input() lista: any[] = [];

  maisDetalhes(item: any) {
    alert(`Imóvel: ${item.titulo}\nDescrição: ${item.descricao}\n${item.detalhes}`);
  }

}

