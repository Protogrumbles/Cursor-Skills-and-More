import { TYPE_COLORS, TYPE_LABELS } from '../../utils/entityUtils';
import type { EntityType } from '../../types';

const legendItems: EntityType[] = [
  'knowledge_doc', 'skill', 'mcp_tool', 'workflow',
  'repository', 'schema', 'output', 'project',
];

export function GraphLegend() {
  return (
    <div className="absolute bottom-4 left-4 z-10 rounded-lg border border-border bg-surface-raised/90 backdrop-blur-sm px-3 py-2">
      <div className="text-[10px] uppercase tracking-wider text-text-muted mb-1.5 font-semibold">
        Legend
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1">
        {legendItems.map(t => (
          <div key={t} className="flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-sm flex-shrink-0"
              style={{ background: TYPE_COLORS[t] }}
            />
            <span className="text-[11px] text-text-secondary">{TYPE_LABELS[t]}</span>
          </div>
        ))}
        <div className="flex items-center gap-1.5 col-span-2 mt-1 pt-1 border-t border-border">
          <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0 bg-accent-red" />
          <span className="text-[11px] text-text-secondary">Broken / Missing</span>
        </div>
      </div>
    </div>
  );
}
