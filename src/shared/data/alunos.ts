import { iniciais } from '../format';
import type { Inscricao, Usuario } from './domain.store';

export type AlunoPerfil = {
  id: string;
  nome: string;
  email: string;
  iniciais: string;
  matricula?: string;
  inscricoes: Inscricao[];
  matriculado: boolean;
};

export function listarAlunos(usuarios: Usuario[], inscricoes: Inscricao[]): AlunoPerfil[] {
  const alunos = new Map<string, AlunoPerfil>();

  usuarios.filter(usuario => usuario.cargos.includes('ALUNO')).forEach(usuario => {
    alunos.set(usuario.email.toLowerCase(), {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
      iniciais: usuario.iniciais || iniciais(usuario.nome),
      inscricoes: [],
      matriculado: false,
    });
  });

  inscricoes.forEach(inscricao => {
    const chave = inscricao.alunoEmail.toLowerCase();
    const perfil = alunos.get(chave) ?? {
      id: inscricao.alunoId,
      nome: inscricao.alunoNome,
      email: inscricao.alunoEmail,
      iniciais: iniciais(inscricao.alunoNome),
      inscricoes: [],
      matriculado: false,
    };

    perfil.inscricoes.push(inscricao);
    perfil.matricula = perfil.matricula || inscricao.matricula;
    perfil.matriculado = perfil.matriculado || inscricao.status === 'DEFERIDA';
    alunos.set(chave, perfil);
  });

  return [...alunos.values()].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
}
