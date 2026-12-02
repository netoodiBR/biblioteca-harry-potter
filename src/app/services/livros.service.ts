import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, timeout } from 'rxjs';
import { Livro } from '../models/livro';

@Injectable({ providedIn: 'root' })
export class LivrosService {
  private readonly url = 'https://potterapi-fedeperin.vercel.app/en/books';

  constructor(private http: HttpClient) {}

  buscarLivros(): Observable<Livro[]> {
    return this.http.get<Livro[]>(this.url).pipe(
      timeout(15000),
      map(livros => {
        if (!Array.isArray(livros) || !livros.every(livro =>
          livro && typeof livro.title === 'string' &&
          typeof livro.releaseDate === 'string' && typeof livro.cover === 'string'
        )) {
          throw new Error('Resposta inválida da PotterAPI.');
        }
        return livros;
      })
    );
  }
}
