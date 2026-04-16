import { useMemo } from 'react';
import { X, Route } from 'lucide-react';
import { useApp } from '../../store';
import { TYPE_COLORS, TYPE_LABELS, STATUS_COLORS, getEntitySource, getSourceIcon } from '../../utils/entityUtils';
import type { DetailTab } from '../../types';

const TABS: { key: DetailTab; label: string }[] = [
  { key: 'overview', label: 'Overview' },
  { key: 'context', label: 'Context' },
  { key: 'implementation', label: 'Implementation' },
  { key: 'relationships', label: 'Relationships' },
];

export function DetailPanel() {
  const { state, dispatch } = useApp();
  const { entities, edges, selectedEntityId, detailTab, traceMode } = state;

  const entity = useMemo(
    () => entities.find(e => e.id === selectedEntityId),
    [entities, selectedEntityId]
  );

  const relatedEdges = useMemo(() => {
    if (!entity) return [];
    return edges.filter(e => e.source === entity.id || e.target === entity.id);
  }, [entity, edges]);

  if (!entity) return null;

  const color = entity.status === 'broken' ? '#ef4444' : TYPE_COLORS[entity.type];
  const source = getEntitySource(entity);

  return (
    <div className="w-80 h-full bg-surface-raised border-l border-border flex flex-col flex-shrink-0 overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border">
        <div className="flex items-center justify-between mb-2">
          <span
            className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded"
            style={{ background: `${color}20`, color }}
          >
            {TYPE_LABELS[entity.type]}
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => dispatch({ type: 'TOGGLE_TRACE' })}
              className="p-1 rounded transition-colors"
              title="Trace Flow"
              style={{
                background: traceMode ? 'rgba(99,102,241,0.2)' : 'transparent',
                color: traceMode ? 'var(--color-accent-indigo)' : 'var(--color-text-muted)',
              }}
            >
              <Route size={14} />
            </button>
            <button
              onClick={() => dispatch({ type: 'SELECT_ENTITY', id: null })}
              className="p-1 rounded hover:bg-surface-hover text-text-muted"
            >
              <X size={14} />
            </button>
          </div>
        </div>
        <h2 className="text-sm font-semibold text-text-primary leading-tight">{entity.name}</h2>
        <div className="flex items-center gap-2 mt-1">
          <span className="flex items-center gap-1 text-[10px] text-text-muted">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: STATUS_COLORS[entity.status] }}
            />
            {entity.status}
          </span>
          <span className="text-[10px] text-text-muted font-mono">
            {getSourceIcon(source)} {source}
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border">
        {TABS.map(tab => (
          <button
            key={tab.key}
            onClick={() => dispatch({ type: 'SET_DETAIL_TAB', tab: tab.key })}
            className="flex-1 py-2 text-[10px] uppercase tracking-wider font-semibold transition-colors border-b-2"
            style={{
              borderColor: detailTab === tab.key ? color : 'transparent',
              color: detailTab === tab.key ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
              background: detailTab === tab.key ? `${color}08` : 'transparent',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {detailTab === 'overview' && <OverviewTab entity={entity} color={color} />}
        {detailTab === 'context' && <ContextTab entity={entity} />}
        {detailTab === 'implementation' && <ImplementationTab entity={entity} />}
        {detailTab === 'relationships' && <RelationshipsTab entity={entity} edges={relatedEdges} entities={entities} dispatch={dispatch} />}
      </div>
    </div>
  );
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <div className="text-[10px] uppercase tracking-wider font-semibold text-text-muted mb-0.5">{children}</div>;
}

function FieldValue({ children, mono }: { children: React.ReactNode; mono?: boolean }) {
  return (
    <div className={`text-xs text-text-secondary ${mono ? 'font-mono' : ''}`}>
      {children || <span className="text-text-muted italic">—</span>}
    </div>
  );
}

function TagList({ tags }: { tags?: string[] }) {
  if (!tags?.length) return <FieldValue>—</FieldValue>;
  return (
    <div className="flex flex-wrap gap-1">
      {tags.map(t => (
        <span
          key={t}
          className="text-[10px] px-1.5 py-0.5 rounded bg-surface border border-border text-text-muted font-mono"
        >
          #{t}
        </span>
      ))}
    </div>
  );
}

function LinkList({ links, label }: { links?: string[]; label: string }) {
  if (!links?.length) return null;
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <div className="space-y-0.5">
        {links.map(l => (
          <div key={l} className="text-xs text-accent-blue font-mono truncate">[[{l}]]</div>
        ))}
      </div>
    </div>
  );
}

function OverviewTab({ entity, color }: { entity: import('../../types').ExplorerEntity; color: string }) {
  return (
    <>
      <div>
        <FieldLabel>ID</FieldLabel>
        <FieldValue mono>{entity.id}</FieldValue>
      </div>
      <div>
        <FieldLabel>Type</FieldLabel>
        <span className="text-xs font-medium" style={{ color }}>{TYPE_LABELS[entity.type]}</span>
      </div>
      <div>
        <FieldLabel>Status</FieldLabel>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full" style={{ background: STATUS_COLORS[entity.status] }} />
          <span className="text-xs text-text-secondary capitalize">{entity.status}</span>
        </div>
      </div>
      {entity.description && (
        <div>
          <FieldLabel>Description</FieldLabel>
          <FieldValue>{entity.description}</FieldValue>
        </div>
      )}
      {entity.project && (
        <div>
          <FieldLabel>Project</FieldLabel>
          <FieldValue>{entity.project}</FieldValue>
        </div>
      )}
      <div>
        <FieldLabel>Tags</FieldLabel>
        <TagList tags={entity.tags} />
      </div>
    </>
  );
}

function ContextTab({ entity }: { entity: import('../../types').ExplorerEntity }) {
  const obs = entity.obsidian;
  if (!obs) {
    return <div className="text-xs text-text-muted italic">No Obsidian context linked.</div>;
  }
  return (
    <>
      <div>
        <FieldLabel>Note Title</FieldLabel>
        <FieldValue>{obs.noteTitle}</FieldValue>
      </div>
      <div>
        <FieldLabel>Note Path</FieldLabel>
        <FieldValue mono>{obs.notePath}</FieldValue>
      </div>
      {obs.excerpt && (
        <div>
          <FieldLabel>Excerpt</FieldLabel>
          <div className="text-xs text-text-secondary leading-relaxed bg-surface rounded p-2 border border-border">
            {obs.excerpt}
          </div>
        </div>
      )}
      <div>
        <FieldLabel>Note Tags</FieldLabel>
        <TagList tags={obs.tags} />
      </div>
      <LinkList links={obs.backlinks} label="Backlinks" />
      <LinkList links={obs.outgoingLinks} label="Outgoing Links" />
      {obs.frontmatter && Object.keys(obs.frontmatter).length > 0 && (
        <div>
          <FieldLabel>Frontmatter</FieldLabel>
          <div className="bg-surface rounded p-2 border border-border text-[11px] font-mono text-text-secondary space-y-0.5">
            {Object.entries(obs.frontmatter).map(([k, v]) => (
              <div key={k}>
                <span className="text-accent-purple">{k}</span>
                <span className="text-text-muted">: </span>
                <span>{typeof v === 'object' ? JSON.stringify(v) : String(v)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

function ImplementationTab({ entity }: { entity: import('../../types').ExplorerEntity }) {
  const gh = entity.github;
  if (!gh) {
    return <div className="text-xs text-text-muted italic">No GitHub context linked.</div>;
  }
  return (
    <>
      <div>
        <FieldLabel>Repository</FieldLabel>
        <FieldValue mono>{gh.repo}</FieldValue>
      </div>
      {gh.branch && (
        <div>
          <FieldLabel>Branch</FieldLabel>
          <FieldValue mono>{gh.branch}</FieldValue>
        </div>
      )}
      {gh.lastCommit && (
        <div>
          <FieldLabel>Last Commit</FieldLabel>
          <FieldValue mono>{gh.lastCommit}</FieldValue>
        </div>
      )}
      {gh.files && gh.files.length > 0 && (
        <div>
          <FieldLabel>Related Files</FieldLabel>
          <div className="space-y-0.5">
            {gh.files.map(f => (
              <div key={f} className="text-[11px] font-mono text-accent-green truncate">{f}</div>
            ))}
          </div>
        </div>
      )}
      {gh.issues && gh.issues.length > 0 && (
        <div>
          <FieldLabel>Issues</FieldLabel>
          <div className="space-y-1">
            {gh.issues.map(i => (
              <div key={i.id} className="flex items-center gap-2 text-xs">
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: i.status === 'open' ? '#22c55e' : '#6b7280' }}
                />
                <span className="text-text-muted font-mono">#{i.id}</span>
                <span className="text-text-secondary truncate">{i.title}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {gh.prs && gh.prs.length > 0 && (
        <div>
          <FieldLabel>Pull Requests</FieldLabel>
          <div className="space-y-1">
            {gh.prs.map(p => (
              <div key={p.id} className="flex items-center gap-2 text-xs">
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: p.status === 'merged' ? '#a855f7' : p.status === 'open' ? '#22c55e' : '#6b7280' }}
                />
                <span className="text-text-muted font-mono">#{p.id}</span>
                <span className="text-text-secondary truncate">{p.title}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

function RelationshipsTab({
  entity,
  edges,
  entities,
  dispatch,
}: {
  entity: import('../../types').ExplorerEntity;
  edges: import('../../types').GraphEdge[];
  entities: import('../../types').ExplorerEntity[];
  dispatch: React.Dispatch<import('../../store').AppAction>;
}) {
  const entityMap = useMemo(() => {
    const map = new Map<string, string>();
    entities.forEach(e => map.set(e.id, e.name));
    return map;
  }, [entities]);

  const incoming = edges.filter(e => e.target === entity.id);
  const outgoing = edges.filter(e => e.source === entity.id);

  return (
    <>
      {entity.inputs?.length ? (
        <div>
          <FieldLabel>Inputs</FieldLabel>
          <div className="space-y-0.5">
            {entity.inputs.map(i => (
              <div key={i} className="text-xs text-accent-blue font-mono">{entityMap.get(i) ?? i}</div>
            ))}
          </div>
        </div>
      ) : null}
      {entity.outputs?.length ? (
        <div>
          <FieldLabel>Outputs</FieldLabel>
          <div className="space-y-0.5">
            {entity.outputs.map(o => (
              <div key={o} className="text-xs text-accent-green font-mono">{entityMap.get(o) ?? o}</div>
            ))}
          </div>
        </div>
      ) : null}
      {entity.dependencies?.length ? (
        <div>
          <FieldLabel>Dependencies</FieldLabel>
          <div className="space-y-0.5">
            {entity.dependencies.map(d => (
              <button
                key={d}
                onClick={() => dispatch({ type: 'SELECT_ENTITY', id: d })}
                className="text-xs text-accent-purple font-mono hover:underline block text-left"
              >
                {entityMap.get(d) ?? d}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {incoming.length > 0 && (
        <div>
          <FieldLabel>Referenced By</FieldLabel>
          <div className="space-y-1">
            {incoming.map(e => (
              <button
                key={e.id}
                onClick={() => dispatch({ type: 'SELECT_ENTITY', id: e.source })}
                className="flex items-center gap-2 text-xs hover:bg-surface-hover rounded px-1 py-0.5 -mx-1 w-full text-left transition-colors"
              >
                <span className="text-text-muted font-mono text-[10px] flex-shrink-0">{e.relation}</span>
                <span className="text-text-secondary truncate">{entityMap.get(e.source) ?? e.source}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {outgoing.length > 0 && (
        <div>
          <FieldLabel>Links To</FieldLabel>
          <div className="space-y-1">
            {outgoing.map(e => (
              <button
                key={e.id}
                onClick={() => dispatch({ type: 'SELECT_ENTITY', id: e.target })}
                className="flex items-center gap-2 text-xs hover:bg-surface-hover rounded px-1 py-0.5 -mx-1 w-full text-left transition-colors"
              >
                <span className="text-text-muted font-mono text-[10px] flex-shrink-0">{e.relation}</span>
                <span className="text-text-secondary truncate">{entityMap.get(e.target) ?? e.target}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <FieldLabel>Edge Summary</FieldLabel>
        <div className="text-xs text-text-muted">
          {incoming.length} incoming &middot; {outgoing.length} outgoing &middot; {incoming.length + outgoing.length} total
        </div>
      </div>
    </>
  );
}
