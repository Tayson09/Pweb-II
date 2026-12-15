import { useNavigate, useParams } from 'react-router-dom';
import { Avatar } from '../../shared/components/Avatar';
import { Card } from '../../shared/components/Card';
import { EmptyState } from '../../shared/components/EmptyState';
import { PageHeader } from '../../shared/components/PageHeader';
import { StatusChip } from '../../shared/components/StatusChip';
import { listarAlunos } from '../../shared/data/alunos';
import { useDomain } from '../../shared/data/domain.store';
import './AlunosPage.css';

export function AlunoDetalheDeppi() {
  const { id } = useParams();
  const nav = useNavigate();
  const usuarios = useDomain(state => state.usuarios);
  const inscricoes = useDomain(state => state.inscricoes);
  const aluno = listarAlunos(usuarios, inscricoes).find(item => item.id === id);

  if (!aluno) {
    return <EmptyState icon="school" title="Aluno não encontrado" action={<button className="alunos-back" type="button" onClick={() => nav('/alunos')}>Voltar para alunos</button>} />;
  }

  return (
    <div className="alunos-detail">
      <button className="alunos-back" type="button" onClick={() => nav('/alunos')}>← Alunos</button>
      <PageHeader title={aluno.nome} subtitle={aluno.matricula ? `Matrícula ${aluno.matricula}` : 'Matrícula não informada'} />
      <div className="alunos-detail__grid">
        <Card title="Dados do aluno">
          <dl className="alunos-detail__data">
            <div><dt>Nome</dt><dd>{aluno.nome}</dd></div>
            <div><dt>E-mail</dt><dd>{aluno.email}</dd></div>
            <div><dt>Matrícula</dt><dd className="mono">{aluno.matricula || 'Não informada'}</dd></div>
            <div><dt>Situação</dt><dd>{aluno.matriculado ? 'Matriculado' : 'Não matriculado'}</dd></div>
          </dl>
        </Card>
        <Card title="Perfil">
          <div className="alunos-detail__profile">
            <Avatar initials={aluno.iniciais} size={64} />
            <p>Perfil de aluno cadastrado no módulo DEPPI.</p>
          </div>
        </Card>
      </div>
      <Card title={`Inscrições em cursos (${aluno.inscricoes.length})`} className="alunos-detail__enrollments">
        {aluno.inscricoes.length === 0 ? (
          <p className="alunos-detail__empty">Este aluno ainda não possui inscrições em cursos.</p>
        ) : (
          <div className="alunos-enrollments">
            {aluno.inscricoes.map(inscricao => (
              <div className="alunos-enrollment" key={inscricao.id}>
                <span>{inscricao.cursoNome}</span>
                <StatusChip status={inscricao.status} size="sm" />
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
