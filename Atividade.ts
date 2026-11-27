export type TipoAtividade = 'trabalho' | 'exercicio' | 'seminario' | 'projeto' | 'outro';

export const TIPOS_ATIVIDADE: { valor: TipoAtividade; rotulo: string }[] = [
  { valor: 'trabalho', rotulo: 'Trabalho' },
  { valor: 'exercicio', rotulo: 'Exercício' },
  { valor: 'seminario', rotulo: 'Seminário' },
  { valor: 'projeto', rotulo: 'Projeto' },
  { valor: 'outro', rotulo: 'Outro' },
];

export interface Atividade {
  id: string;
  disciplinaId: string;
  titulo: string;
  descricao: string;
  tipo: TipoAtividade;
  dataEntrega: string; // AAAA-MM-DD
  concluida: boolean;
}
