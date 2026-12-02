import { test } from 'node:test';
import assert from 'node:assert/strict';
import { extrairAno } from '../src/app/utils/ano-publicacao.ts';

test('extrai o ano de uma data textual em inglês', () => {
  assert.equal(extrairAno('Jun 26, 1997'), '1997');
  assert.equal(extrairAno('July 21, 2007'), '2007');
});

test('extrai o ano independentemente do tamanho do mês', () => {
  assert.equal(extrairAno('May 5, 2001'), '2001');
  assert.equal(extrairAno('September 9, 2010'), '2010');
});

test('apresenta mensagem quando a data não contém ano', () => {
  assert.equal(extrairAno(''), 'Ano não informado');
  assert.equal(extrairAno('Data desconhecida'), 'Ano não informado');
});
