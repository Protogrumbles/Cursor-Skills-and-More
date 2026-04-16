import { useMemo } from 'react';
import { useApp } from '../store';
import { TYPE_COLORS, TYPE_LABELS, STATUS_COLORS, getEntitySource, getDependencyCount } from '../utils/entityUtils';

export function CatalogView() {
  const { state, dispatch } = useApp();
  const { entities, edges, selectedEntityId, sourceFilter, statusFilter, searchQuery } = state;

  const filtered = useMemo(() => {
    return entities.filter(e => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const match = e.name.toLowerCase().includes(q)
          || e.description?.toLowerCase().includes(q)
          || e.tags?.some(t => t.toLowerCase().includes(q));
        if (!match) return false;
      }
      if (sourceFilter !== 'all' && getEntitySource(e) !== sourceFilter) return false;
      if (statusFilter !== 'all' && e.status !== statusFilter) return false;
      return true;
    });
  }, [entities, searchQuery, sourceFilter, statusFilter]);

  return (
    <div className="w-full h-full overflow-auto bg-surface p-4">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-border">
            {['Name', 'Type', 'Source', 'Project', 'Status', 'Connections'].map(h => (
              <th
                key={h}
                className="text-[10px] uppercase tracking-wider font-semibold text-text-muted py-2 px-3"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filtered.map(entity => {
            const color = entity.status === 'broken' ? '#ef4444' : TYPE_COLORS[entity.type];
            const source = getEntitySource(entity);
            const depCount = getDependencyCount(entity.id, edges);
            const isSelected = entity.id === selectedEntityId;

            return (
              <tr
                key={entity.id}
                onClick={() => dispatch({ type: 'SELECT_ENTITY', id: entity.id })}
                className="border-b border-border cursor-pointer transition-colors"
                style={{
                  background: isSelected ? 'var(--color-surface-active)' : 'transparent',
                }}
                onMouseEnter={e => {
                  if (!isSelected) (e.currentTarget as HTMLElement).style.background = 'var(--color-surface-hover)';
                }}
                onMouseLeave={e => {
                  if (!isSelected) (e.currentTarget as HTMLElement).style.background = 'transparent';
                }}
              >
                <td className="py-2 px-3">
                  <div className="text-xs font-medium text-text-primary">{entity.name}</div>
                  {entity.description && (
                    <div className="text-[10px] text-text-muted truncate max-w-xs mt-0.5">
                      {entity.description}
                    </div>
                  )}
                </td>
                <td className="py-2 px-3">
                  <span
                    className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded"
                    style={{ background: `${color}20`, color }}
                  >
                    {TYPE_LABELS[entity.type]}
                  </span>
                </td>
                <td className="py-2 px-3">
                  <span className="text-[10px] font-mono text-text-muted capitalize">{source}</span>
                </td>
                <td className="py-2 px-3">
                  <span className="text-xs text-text-secondary">{entity.project ?? '—'}</span>
                </td>
                <td className="py-2 px-3">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ background: STATUS_COLORS[entity.status] }}
                    />
                    <span className="text-[10px] text-text-secondary capitalize">{entity.status}</span>
                  </div>
                </td>
                <td className="py-2 px-3">
                  <span className="text-xs text-text-muted font-mono">{depCount}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
