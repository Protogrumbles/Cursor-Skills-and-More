import { useMemo } from 'react';
import {
  Search, FileText, Zap, Wrench, GitFork, Database, FolderKanban,
  Tag, AlertTriangle, ChevronLeft, ChevronRight, LayoutGrid,
  Filter,
} from 'lucide-react';
import { useApp } from '../../store';
import { TYPE_COLORS, getEntitySource } from '../../utils/entityUtils';
import type { ExplorerEntity, EntityType, SourceFilter, StatusFilter } from '../../types';

interface SidebarSectionDef {
  key: string;
  label: string;
  icon: React.ReactNode;
  filter: (e: ExplorerEntity) => boolean;
}

const SECTIONS: SidebarSectionDef[] = [
  { key: 'all_notes', label: 'All Notes', icon: <FileText size={14} />, filter: (e) => e.type === 'knowledge_doc' },
  { key: 'skills', label: 'Skills', icon: <Zap size={14} />, filter: (e) => e.type === 'skill' },
  { key: 'mcp_tools', label: 'MCP Tools', icon: <Wrench size={14} />, filter: (e) => e.type === 'mcp_tool' },
  { key: 'workflows', label: 'Workflows', icon: <GitFork size={14} />, filter: (e) => e.type === 'workflow' },
  { key: 'repositories', label: 'Repositories', icon: <Database size={14} />, filter: (e) => e.type === 'repository' },
  { key: 'projects', label: 'Projects', icon: <FolderKanban size={14} />, filter: (e) => e.type === 'project' },
  { key: 'schemas', label: 'Schemas', icon: <LayoutGrid size={14} />, filter: (e) => e.type === 'schema' },
  { key: 'outputs', label: 'Outputs', icon: <Database size={14} />, filter: (e) => e.type === 'output' },
  { key: 'broken', label: 'Broken Links', icon: <AlertTriangle size={14} />, filter: (e) => e.status === 'broken' },
];

export function Sidebar() {
  const { state, dispatch } = useApp();
  const { entities, selectedEntityId, sourceFilter, statusFilter, searchQuery, sidebarCollapsed } = state;

  const filteredEntities = useMemo(() => {
    return entities.filter(e => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const match = e.name.toLowerCase().includes(q)
          || e.description?.toLowerCase().includes(q)
          || e.tags?.some(t => t.toLowerCase().includes(q));
        if (!match) return false;
      }
      if (sourceFilter !== 'all') {
        const src = getEntitySource(e);
        if (src !== sourceFilter) return false;
      }
      if (statusFilter !== 'all' && e.status !== statusFilter) return false;
      return true;
    });
  }, [entities, searchQuery, sourceFilter, statusFilter]);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    entities.forEach(e => e.tags?.forEach(t => tags.add(t)));
    return Array.from(tags).sort();
  }, [entities]);

  if (sidebarCollapsed) {
    return (
      <div className="w-10 h-full bg-surface-raised border-r border-border flex flex-col items-center pt-3">
        <button
          onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
          className="p-1.5 rounded hover:bg-surface-hover text-text-muted"
        >
          <ChevronRight size={14} />
        </button>
      </div>
    );
  }

  return (
    <div className="w-64 h-full bg-surface-raised border-r border-border flex flex-col flex-shrink-0 overflow-hidden">
      {/* Header */}
      <div className="px-3 py-3 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-accent-indigo/20 flex items-center justify-center">
            <span className="text-accent-indigo text-xs font-bold">A</span>
          </div>
          <span className="text-xs font-semibold text-text-primary tracking-wide">AI SYSTEMS EXPLORER</span>
        </div>
        <button
          onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
          className="p-1 rounded hover:bg-surface-hover text-text-muted"
        >
          <ChevronLeft size={14} />
        </button>
      </div>

      {/* Search */}
      <div className="px-3 py-2 border-b border-border">
        <div className="relative">
          <Search size={13} className="absolute left-2 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search entities..."
            value={searchQuery}
            onChange={e => dispatch({ type: 'SET_SEARCH', query: e.target.value })}
            className="w-full pl-7 pr-2 py-1.5 bg-surface text-xs text-text-primary rounded border border-border focus:border-accent-indigo focus:outline-none placeholder:text-text-muted"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="px-3 py-2 border-b border-border space-y-1.5">
        <div className="flex items-center gap-1 text-text-muted">
          <Filter size={10} />
          <span className="text-[10px] uppercase tracking-wider font-semibold">Filters</span>
        </div>
        <div className="flex gap-1 flex-wrap">
          {(['all', 'obsidian', 'github', 'hybrid'] as SourceFilter[]).map(f => (
            <button
              key={f}
              onClick={() => dispatch({ type: 'SET_SOURCE_FILTER', filter: f })}
              className="text-[10px] px-1.5 py-0.5 rounded border transition-colors"
              style={{
                borderColor: sourceFilter === f ? 'var(--color-accent-indigo)' : 'var(--color-border)',
                background: sourceFilter === f ? 'rgba(99,102,241,0.15)' : 'transparent',
                color: sourceFilter === f ? 'var(--color-accent-indigo)' : 'var(--color-text-muted)',
              }}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="flex gap-1 flex-wrap">
          {(['all', 'active', 'draft', 'broken'] as StatusFilter[]).map(f => (
            <button
              key={f}
              onClick={() => dispatch({ type: 'SET_STATUS_FILTER', filter: f })}
              className="text-[10px] px-1.5 py-0.5 rounded border transition-colors"
              style={{
                borderColor: statusFilter === f ? 'var(--color-accent-teal)' : 'var(--color-border)',
                background: statusFilter === f ? 'rgba(20,184,166,0.15)' : 'transparent',
                color: statusFilter === f ? 'var(--color-accent-teal)' : 'var(--color-text-muted)',
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Overview */}
      <div className="px-3 py-2 border-b border-border">
        <div className="text-[10px] uppercase tracking-wider font-semibold text-text-muted mb-1">Overview</div>
        <div className="grid grid-cols-3 gap-1">
          {(['knowledge_doc', 'skill', 'mcp_tool', 'workflow', 'repository', 'project', 'schema', 'output'] as EntityType[]).map(t => {
            const count = filteredEntities.filter(e => e.type === t).length;
            if (count === 0) return null;
            return (
              <div
                key={t}
                className="flex items-center gap-1 text-[10px] text-text-secondary cursor-pointer hover:text-text-primary transition-colors"
                onClick={() => dispatch({ type: 'SET_TYPE_FILTER', filter: state.typeFilter === t ? 'all' : t })}
                style={{ color: state.typeFilter === t ? TYPE_COLORS[t] : undefined }}
              >
                <span className="w-1.5 h-1.5 rounded-sm flex-shrink-0" style={{ background: TYPE_COLORS[t] }} />
                <span>{count}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Sections */}
      <div className="flex-1 overflow-y-auto">
        {SECTIONS.map(section => {
          const items = filteredEntities.filter(section.filter);
          if (items.length === 0) return null;
          return (
            <div key={section.key} className="border-b border-border">
              <div className="px-3 py-1.5 flex items-center gap-1.5 text-text-muted">
                {section.icon}
                <span className="text-[10px] uppercase tracking-wider font-semibold">{section.label}</span>
                <span className="text-[10px] ml-auto">{items.length}</span>
              </div>
              {items.map(entity => (
                <button
                  key={entity.id}
                  onClick={() => dispatch({ type: 'SELECT_ENTITY', id: entity.id })}
                  className="w-full px-3 py-1 text-left flex items-center gap-2 transition-colors"
                  style={{
                    background: selectedEntityId === entity.id ? 'var(--color-surface-active)' : 'transparent',
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{
                      background: entity.status === 'broken' ? '#ef4444' : TYPE_COLORS[entity.type],
                    }}
                  />
                  <span
                    className="text-xs truncate"
                    style={{
                      color: selectedEntityId === entity.id ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                    }}
                  >
                    {entity.name}
                  </span>
                </button>
              ))}
            </div>
          );
        })}

        {/* Tags section */}
        <div className="border-b border-border">
          <div className="px-3 py-1.5 flex items-center gap-1.5 text-text-muted">
            <Tag size={14} />
            <span className="text-[10px] uppercase tracking-wider font-semibold">Tags</span>
            <span className="text-[10px] ml-auto">{allTags.length}</span>
          </div>
          <div className="px-3 pb-2 flex flex-wrap gap-1">
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => dispatch({ type: 'SET_SEARCH', query: tag })}
                className="text-[10px] px-1.5 py-0.5 rounded bg-surface border border-border text-text-muted hover:text-text-secondary hover:border-border-bright transition-colors font-mono"
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
