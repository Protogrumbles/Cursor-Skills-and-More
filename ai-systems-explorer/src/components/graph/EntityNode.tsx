import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import type { ExplorerEntity } from '../../types';
import { TYPE_COLORS, TYPE_LABELS, STATUS_COLORS, getEntitySource, getSourceIcon } from '../../utils/entityUtils';

interface EntityNodeProps {
  data: {
    entity: ExplorerEntity;
    selected: boolean;
    dimmed: boolean;
  };
}

function EntityNodeComponent({ data }: EntityNodeProps) {
  const { entity, selected, dimmed } = data;
  const color = entity.status === 'broken' ? '#ef4444' : TYPE_COLORS[entity.type];
  const source = getEntitySource(entity);

  return (
    <div
      className="relative group"
      style={{
        opacity: dimmed ? 0.15 : 1,
        transition: 'opacity 0.3s ease, transform 0.2s ease',
        transform: selected ? 'scale(1.02)' : 'scale(1)',
      }}
    >
      <Handle type="target" position={Position.Left} className="!w-2 !h-2 !bg-border-bright !border-0" />
      <Handle type="source" position={Position.Right} className="!w-2 !h-2 !bg-border-bright !border-0" />

      <div
        className="rounded-lg border px-3 py-2.5 min-w-[180px] max-w-[220px] cursor-pointer"
        style={{
          background: selected ? 'var(--color-surface-active)' : 'var(--color-surface-raised)',
          borderColor: selected ? color : 'var(--color-border)',
          boxShadow: selected ? `0 0 20px ${color}30, 0 0 0 1px ${color}` : '0 2px 8px rgba(0,0,0,0.3)',
        }}
      >
        {/* Top row: type badge + source indicator */}
        <div className="flex items-center justify-between mb-1.5">
          <span
            className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded"
            style={{ background: `${color}20`, color }}
          >
            {TYPE_LABELS[entity.type]}
          </span>
          <span
            className="text-[10px] font-mono"
            style={{ color: 'var(--color-text-muted)' }}
            title={`Source: ${source}`}
          >
            {getSourceIcon(source)} {source}
          </span>
        </div>

        {/* Title */}
        <div
          className="text-sm font-medium truncate leading-tight"
          style={{ color: 'var(--color-text-primary)' }}
          title={entity.name}
        >
          {entity.name}
        </div>

        {/* Status + tags */}
        <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
          <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
            style={{ background: STATUS_COLORS[entity.status] }}
            title={entity.status}
          />
          {entity.tags?.slice(0, 2).map(tag => (
            <span
              key={tag}
              className="text-[9px] px-1 py-0.5 rounded font-mono"
              style={{
                background: 'var(--color-surface)',
                color: 'var(--color-text-muted)',
              }}
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export const EntityNode = memo(EntityNodeComponent);
