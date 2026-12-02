import { Component, Input } from '@angular/core';
import { Livro } from '../../models/livro';
import { extrairAno } from '../../utils/ano-publicacao';

@Component({
  selector: 'app-livro-card',
  templateUrl: './livro-card.component.html',
  styleUrls: ['./livro-card.component.scss'],
  standalone: false
})
export class LivroCardComponent {
  @Input({ required: true }) livro!: Livro;
  readonly extrairAno = extrairAno;
}
