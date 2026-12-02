import { Component, ElementRef, ViewChild } from '@angular/core';
import { finalize } from 'rxjs';
import { Livro } from '../../models/livro';
import { LivrosService } from '../../services/livros.service';
import { extrairAno } from '../../utils/ano-publicacao';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false
})
export class HomePage {
  livros: Livro[] = [];
  livroSelecionado: Livro | null = null;
  carregando = false;
  buscaRealizada = false;
  erro = '';
  readonly extrairAno = extrairAno;

  @ViewChild('detalhes') detalhes?: ElementRef<HTMLElement>;

  constructor(private livrosService: LivrosService) {}

  buscarLivros(): void {
    if (this.carregando) return;

    this.carregando = true;
    this.buscaRealizada = false;
    this.erro = '';
    this.livros = [];
    this.livroSelecionado = null;

    // A requisição só acontece após o clique no botão.
    this.livrosService.buscarLivros()
      .pipe(finalize(() => this.carregando = false))
      .subscribe({
        next: livros => {
          this.livros = livros;
          this.buscaRealizada = true;
        },
        error: () => {
          this.erro = 'Não foi possível buscar os livros. Verifique sua conexão e tente novamente.';
        }
      });
  }

  selecionarLivro(livro: Livro): void {
    this.livroSelecionado = livro;

    // Em telas pequenas o card fica abaixo da lista.
    if (window.matchMedia('(max-width: 700px)').matches) {
      requestAnimationFrame(() => {
        this.detalhes?.nativeElement.scrollIntoView({ block: 'start', behavior: 'smooth' });
      });
    }
  }
}
