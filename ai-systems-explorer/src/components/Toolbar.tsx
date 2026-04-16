import { Network, List, Route, BookOpen } from 'lucide-react';
import { useApp } from '../store';
import type { ViewMode } from '../types';

const VIEW_BUTTONS: { mode: ViewMode; icon: React.ReactNode; label: string }[] = [
  { mode: 'graph', icon: <Network size={13} />, label: 'Graph' },
  { mode: 'catalog', icon: <List size={13} />, label: 'Catalog' },
  { mode: 'playbook', icon: <BookOpen size={13} />, label: 'Playbook' },
];

export function Toolbar() {
  const { state, dispatch } = useApp();
  const { viewMode, traceMode, selectedEntityId } = state;

  return (
    <div className="h-10 bg-surface-raised border-b border-border flex items-center px-4 justify-between flex-shrink-0">
      <div className="flex items-center gap-1">
        {VIEW_BUTTONS.map(btn => (
          <button
            key={btn.mode}
            onClick={() => dispatch({ type: 'SET_VIEW_MODE', mode: btn.mode })}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded text-xs transition-colors"
            style={{
              background: viewMode === btn.mode ? 'var(--color-surface-active)' : 'transparent',
              color: viewMode === btn.mode ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
            }}
          >
            {btn.icon}
            {btn.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2">
        {selectedEntityId && (
          <button
            onClick={() => dispatch({ type: 'TOGGLE_TRACE' })}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded text-xs transition-colors"
            style={{
              background: traceMode ? 'rgba(99,102,241,0.2)' : 'transparent',
              color: traceMode ? 'var(--color-accent-indigo)' : 'var(--color-text-muted)',
              border: traceMode ? '1px solid var(--color-accent-indigo)' : '1px solid transparent',
            }}
          >
            <Route size={13} />
            Trace Flow
          </button>
        )}
        <div className="text-[10px] text-text-muted font-mono">
          {state.entities.length} nodes &middot; {state.edges.length} edges
        </div>
      </div>
    </div>
  );
}
