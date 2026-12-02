# Biblioteca Harry Potter

Aplicação mobile desenvolvida com Ionic e Angular para a atividade de revisão da segunda avaliação de Mobile. A aplicação consulta a PotterAPI e permite visualizar os livros da saga Harry Potter, seus anos de publicação e as capas.

## Tecnologias

- Ionic 8 e Angular 20, com **NgModules** (sem componentes standalone).
- TypeScript, HTML, SCSS e RxJS.
- HttpClient, Observable e subscribe().
- [PotterAPI](https://github.com/fedeperin/potterapi).

## Instalação e execução

Pré-requisito: Node.js 22 LTS (versão 22.12 ou superior dentro da linha 22) e npm. Utilize um terminal na pasta do projeto.

```bash
npm install
npm start
```

Abra `http://localhost:4200` no navegador. A aplicação pode ser visualizada em modo de dispositivo móvel nas ferramentas de desenvolvimento do navegador.

Outra opção, usando o Ionic CLI:

```bash
npm install -g @ionic/cli
ionic serve
```

O Ionic CLI normalmente disponibiliza a aplicação em `http://localhost:8100`.

Para gerar a versão de produção, execute `npm run build`. Os arquivos serão gerados na pasta `www/`.

## Funcionamento

1. A tela inicial apresenta o botão **Buscar Livros**, sem consultar a API automaticamente.
2. Após o clique, o serviço Angular solicita os livros e a tela apresenta um indicador de carregamento.
3. A listagem mostra somente o título e o ano, extraído da data `releaseDate`.
4. Ao selecionar um livro, o card apresenta seu título, ano e capa. Selecionar outro livro atualiza o card.
5. Caso a consulta falhe, uma mensagem é exibida e o botão permite uma nova tentativa.

O endpoint utilizado é `GET https://potterapi-fedeperin.vercel.app/en/books`. Os livros são recebidos dinamicamente da API, sem uma lista fixa no código. É necessário ter acesso à internet para carregar os livros e as imagens.

## Organização do código

```text
src/app/
├── app.component.ts
├── app.component.html
├── app.module.ts
├── app-routing.module.ts
├── components/livro-card/
├── models/livro.ts
├── pages/home/
├── services/livros.service.ts
└── utils/ano-publicacao.ts
```

- `AppModule`: configura o Ionic, HttpClient e roteamento.
- `HomePageModule`: declara a página inicial e o componente do card.
- `HomePage`: gerencia a busca, os estados da interface e a seleção.
- `LivrosService`: centraliza a comunicação HTTP.
- `LivroCardComponent`: apresenta os detalhes do livro recebido via `@Input`.
- `extrairAno`: extrai o ano da data textual.

## Testes

Execute `npm test` (Node.js 22.12 ou superior) para verificar a extração do ano. Para conferir a interface manualmente:

- Abra a aplicação e confira que nenhuma consulta a `/en/books` ocorre antes do clique.
- Clique em **Buscar Livros**, observe o indicador e confira a lista retornada.
- Selecione dois livros diferentes e confira a atualização do título, ano e capa.
- Simule uma falha de rede, clique no botão e confira a mensagem; depois restabeleça a conexão e tente novamente.
- Teste em uma largura móvel e em uma largura de desktop.
