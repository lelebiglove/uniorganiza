import { Usuario } from '../models/Usuario';
import { Disciplina } from '../models/Disciplina';
import { Atividade } from '../models/Atividade';
import { Prova } from '../models/Prova';

export const usuarioMock: Usuario = {
  id: 'u1',
  nome: 'Leandro Isaac Corrêia de Brito',
  email: 'leandro@exemplo.com',
  curso: 'Sistemas de Informação',
  instituicao: 'UFRN – CERES',
  notificacoes: true,
};

export const disciplinasMock: Disciplina[] = [
  { id: 'd1', nome: 'Programação para Dispositivos Móveis', codigo: 'DCT1111', professor: 'Arthur Souza', semestre: '2026.2', cor: '#3F6FD8' },
  { id: 'd2', nome: 'Banco de Dados', codigo: 'DCT1205', professor: 'Marina Lopes', semestre: '2026.2', cor: '#E08A1E' },
  { id: 'd3', nome: 'Engenharia de Software', codigo: 'DCT1310', professor: 'Carlos Menezes', semestre: '2026.2', cor: '#7B52C9' },
  { id: 'd4', nome: 'Contabilidade e Custos', codigo: 'DCT1420', professor: 'Helena Prado', semestre: '2026.2', cor: '#2E9E6B' },
];

export const atividadesMock: Atividade[] = [
  { id: 'a1', disciplinaId: 'd1', titulo: 'Trabalho Unidade II – Modelo e Interface', descricao: 'Modelar entidades, criar telas e navegação do projeto final.', tipo: 'projeto', dataEntrega: '2026-12-03', concluida: false },
  { id: 'a2', disciplinaId: 'd2', titulo: 'Lista de exercícios de modelagem', descricao: 'Diagrama entidade-relacionamento da lista 4.', tipo: 'exercicio', dataEntrega: '2026-11-30', concluida: false },
  { id: 'a3', disciplinaId: 'd3', titulo: 'Seminário sobre metodologias ágeis', descricao: 'Apresentação de 15 minutos sobre Scrum e Kanban.', tipo: 'seminario', dataEntrega: '2026-12-08', concluida: false },
  { id: 'a4', disciplinaId: 'd4', titulo: 'Lista 6 – Diário e Razonetes', descricao: 'Resolver os exercícios de lançamentos contábeis.', tipo: 'exercicio', dataEntrega: '2026-11-27', concluida: false },
  { id: 'a5', disciplinaId: 'd3', titulo: 'Relatório de requisitos', descricao: 'Documento de requisitos do projeto da disciplina.', tipo: 'trabalho', dataEntrega: '2026-11-20', concluida: true },
];

export const provasMock: Prova[] = [
  { id: 'p1', disciplinaId: 'd1', titulo: 'Prova da Unidade II', data: '2026-12-10', horario: '14:00', local: 'Sala 12', conteudo: 'Componentes, estado, navegação e listas.' },
  { id: 'p2', disciplinaId: 'd4', titulo: 'Prova de Contabilidade e Custos', data: '2026-12-02', horario: '08:00', local: 'Sala 5', conteudo: 'Diário, Razonetes, Balanço e DRE.' },
  { id: 'p3', disciplinaId: 'd2', titulo: 'Avaliação de Banco de Dados', data: '2026-12-15', horario: '10:00', local: 'Laboratório 2', conteudo: 'Modelagem relacional e SQL.' },
];
