import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Avatar } from '../../shared/components/Avatar';
import { EmptyState } from '../../shared/components/EmptyState';
import { PageHeader } from '../../shared/components/PageHeader';
import { SearchInput } from '../../shared/components/SearchInput';
import { Select } from '../../shared/components/Select';
import { listarAlunos } from '../../shared/data/alunos';
import { useDomain } from '../../shared/data/domain.store';
import './AlunosPage.css';

type FiltroMatricula = 'TODOS' | 'MATRICULADOS' | 'NAO_MATRICULADOS';

export function AlunosPage() {
  const usuarios = useDomain(state => state.usuarios);
  const inscricoes = useDomain(state => state.inscricoes);
  const nav = useNavigate();
  const [busca, setBusca] = useState('');
  const [filtro, setFiltro] = useState<FiltroMatricula>('TODOS');
  const alunos = useMemo(() => listarAlunos(usuarios, inscricoes), [usuarios, inscricoes]);
  const matriculados = alunos.filter(aluno => aluno.matriculado).length;
  const filtrados = alunos.filter(aluno => {
    const correspondeBusca = `${aluno.nome} ${aluno.email} ${aluno.matricula ?? ''}`
      .toLocaleLowerCase('pt-BR')
      .includes(busca.toLocaleLowerCase('pt-BR'));
    const correspondeFiltro = filtro === 'TODOS'
      || (filtro === 'MATRICULADOS' && aluno.matriculado)
      || (filtro === 'NAO_MATRICULADOS' && !aluno.matriculado);
    return correspondeBusca && correspondeFiltro;
  });

  return (
    <div>
      <PageHeader title="Alunos" subtitle={`${alunos.length} alunos cadastrados`} />

      <div className="alunos__filters">
        <SearchInput
          placeholder="Buscar por nome, e-mail ou matrícula"
          value={busca}
          onChange={event => setBusca(event.target.value)}
        />
        <Select
          aria-label="Filtrar por situação de matrícula"
          value={filtro}
          onChange={event => setFiltro(event.target.value as FiltroMatricula)}
        >
          <option value="TODOS">Todas as situações</option>
          <option value="MATRICULADOS">Matriculados ({matriculados})</option>
          <option value="NAO_MATRICULADOS">Não matriculados ({alunos.length - matriculados})</option>
        </Select>
      </div>

      {filtrados.length === 0 ? (
        <EmptyState
          icon="school"
          title="Nenhum aluno encontrado"
          description="Tente ajustar a busca ou o filtro de matrícula."
        />
      ) : (
        <div className="alunos-table-wrap">
          <table className="alunos-table">
            <thead>
              <tr><th>Aluno</th><th>Matrícula</th><th>Cursos</th><th>Situação</th></tr>
            </thead>
            <tbody>
              {filtrados.map(aluno => (
                <tr key={aluno.id} onClick={() => nav(`/alunos/${aluno.id}`)}>
                  <td>
                    <div className="alunos-person">
                      <Avatar initials={aluno.iniciais} size={36} />
                      <span>
                        <strong>{aluno.nome}</strong>
                        <small>{aluno.email}</small>
                      </span>
                    </div>
                  </td>
                  <td className="mono">{aluno.matricula || '—'}</td>
                  <td>{aluno.inscricoes.length}</td>
                  <td>
                    <span className={`alunos-status ${aluno.matriculado ? 'alunos-status--active' : ''}`}>
                      {aluno.matriculado ? 'Matriculado' : 'Não matriculado'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
