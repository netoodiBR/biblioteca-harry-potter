// A PotterAPI devolve a data por extenso, e não apenas o ano.
export function extrairAno(data: string): string {
  return data.match(/\b\d{4}\b/)?.[0] ?? 'Ano não informado';
}
