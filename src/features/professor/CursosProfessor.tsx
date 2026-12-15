import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../../shared/components/PageHeader';
import { Button } from '../../shared/components/Button';
import { SearchInput } from '../../shared/components/SearchInput';
import { CourseCard } from '../../shared/components/CourseCard';
import { EmptyState } from '../../shared/components/EmptyState';
import { useDomain } from '../../shared/data/domain.store';
import type { CourseStatus } from '../../shared/data/domain.store';
import '../deppi/cursos-grid.css';
import './CursosProfessor.css';

const FILTROS: { label: string; value: CourseStatus | 'TODOS' }[] = [
  { label: 'Todos', value: 'TODOS' },
  { label: 'Em andamento', value: 'ANDAMENTO' },
  { label: 'Em análise', value: 'ANALISE' },
  { label: 'Concluído', value: 'CONCLUIDO' },
  { label: 'Fechado', value: 'FECHADO' },
];

export function CursosProfessor() {
  const cursos = useDomain(s => s.cursos);
  const nav = useNavigate();
  const [busca, setBusca] = useState('');
  const [status, setStatus] = useState<CourseStatus | 'TODOS'>('TODOS');

  const filtrados = cursos.filter(c => {
    const bateBusca = c.nome.toLowerCase().includes(busca.toLowerCase());
    const bateStatus = status === 'TODOS' || c.status === status;
    return bateBusca && bateStatus;
  });

  return (
    <div>
      <PageHeader
        title="Cursos de extensão"
        subtitle="Cursos cadastrados no sistema"
        action={<Button leftIcon="add" onClick={() => nav('/cursos/novo')}>Novo curso</Button>}
      />

      <div className="cursos-prof__toolbar">
        <SearchInput placeholder="Buscar por nome" value={busca} onChange={e => setBusca(e.target.value)} />
        <div className="cursos-prof__filtros">
          {FILTROS.map(f => (
            <button
              key={f.value}
              type="button"
              className={`cursos-prof__filtro ${status === f.value ? 'cursos-prof__filtro--ativo' : ''}`}
              onClick={() => setStatus(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {filtrados.length === 0
        ? <EmptyState icon="school" title="Nenhum curso encontrado" />
        : <div className="cursos-grid">{filtrados.map(c => <CourseCard key={c.id} curso={c} />)}</div>}
    </div>
  );
}
