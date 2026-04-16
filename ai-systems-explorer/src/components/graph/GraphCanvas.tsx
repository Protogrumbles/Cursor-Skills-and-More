import { useMemo, useCallback } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
} from '@xyflow/react';
import { useApp } from '../../store';
import { EntityNode } from './EntityNode';
import { GraphLegend } from './GraphLegend';
import { TYPE_COLORS } from '../../utils/entityUtils';
import type { ExplorerEntity, GraphEdge as AppEdge } from '../../types';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const nodeTypes: Record<string, any> = { entity: EntityNode };

function layoutNodes(entities: ExplorerEntity[]): Node[] {
  const typeGroups: Record<string, ExplorerEntity[]> = {};
  for (const e of entities) {
    const group = typeGroups[e.type] ?? [];
    group.push(e);
    typeGroups[e.type] = group;
  }

  const typeOrder = [
    'project', 'knowledge_doc', 'skill', 'mcp_tool',
    'workflow', 'schema', 'output', 'repository', 'issue',
  ];

  const nodes: Node[] = [];
  let colX = 0;

  for (const type of typeOrder) {
    const group = typeGroups[type];
    if (!group) continue;

    let rowY = 0;
    for (const entity of group) {
      nodes.push({
        id: entity.id,
        type: 'entity',
        position: { x: colX, y: rowY },
        data: { entity, selected: false, dimmed: false },
      });
      rowY += 120;
    }
    colX += 280;
  }

  return nodes;
}

function buildFlowEdges(edges: AppEdge[]): Edge[] {
  return edges.map(e => ({
    id: e.id,
    source: e.source,
    target: e.target,
    label: e.label,
    type: 'default',
    animated: e.relation === 'invokes' || e.relation === 'triggered_by',
    style: {
      stroke: e.relation === 'blocked_by' ? '#ef4444' : '#3a3d52',
      strokeWidth: 1.5,
    },
    labelStyle: {
      fill: '#5c6078',
      fontSize: 10,
    },
    labelBgStyle: {
      fill: '#161822',
      fillOpacity: 0.8,
    },
  }));
}

export function GraphCanvas() {
  const { state, dispatch } = useApp();
  const { entities, edges: appEdges, selectedEntityId, traceMode } = state;

  const traceNeighbors = useMemo(() => {
    if (!traceMode || !selectedEntityId) return null;
    const neighbors = new Set<string>();
    neighbors.add(selectedEntityId);
    for (const e of appEdges) {
      if (e.source === selectedEntityId) neighbors.add(e.target);
      if (e.target === selectedEntityId) neighbors.add(e.source);
    }
    return neighbors;
  }, [traceMode, selectedEntityId, appEdges]);

  const initialNodes = useMemo(() => {
    return layoutNodes(entities).map(n => ({
      ...n,
      data: {
        ...(n.data as Record<string, unknown>),
        selected: n.id === selectedEntityId,
        dimmed: traceNeighbors ? !traceNeighbors.has(n.id) : false,
      },
    }));
  }, [entities, selectedEntityId, traceNeighbors]);

  const initialEdges = useMemo(() => {
    const flowEdges = buildFlowEdges(appEdges);
    if (!traceNeighbors) return flowEdges;
    return flowEdges.map(e => ({
      ...e,
      style: {
        ...e.style,
        opacity: traceNeighbors.has(e.source) && traceNeighbors.has(e.target) ? 1 : 0.08,
      },
    }));
  }, [appEdges, traceNeighbors]);

  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [flowEdges, , onEdgesChange] = useEdgesState(initialEdges);

  const displayNodes = useMemo(() => {
    return nodes.map(n => ({
      ...n,
      data: {
        ...(n.data as Record<string, unknown>),
        entity: entities.find(e => e.id === n.id)
          ? (n.data as Record<string, unknown>).entity
          : (n.data as Record<string, unknown>).entity,
        selected: n.id === selectedEntityId,
        dimmed: traceNeighbors ? !traceNeighbors.has(n.id) : false,
      },
    }));
  }, [nodes, selectedEntityId, traceNeighbors, entities]);

  const displayEdges = useMemo(() => {
    if (!traceNeighbors) return flowEdges;
    return flowEdges.map(e => ({
      ...e,
      style: {
        ...e.style,
        opacity: traceNeighbors.has(e.source) && traceNeighbors.has(e.target) ? 1 : 0.08,
      },
    }));
  }, [flowEdges, traceNeighbors]);

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      dispatch({ type: 'SELECT_ENTITY', id: node.id });
    },
    [dispatch]
  );

  const onPaneClick = useCallback(() => {
    dispatch({ type: 'SELECT_ENTITY', id: null });
  }, [dispatch]);

  return (
    <div className="relative w-full h-full">
      <ReactFlow
        nodes={displayNodes}
        edges={displayEdges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.3}
        maxZoom={2}
        proOptions={{ hideAttribution: true }}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#1e2030" />
        <Controls position="top-right" />
        <MiniMap
          position="bottom-right"
          nodeColor={node => {
            const entity = (node.data as Record<string, unknown>).entity as ExplorerEntity;
            return entity.status === 'broken' ? '#ef4444' : TYPE_COLORS[entity.type];
          }}
          maskColor="rgba(15, 17, 23, 0.8)"
        />
      </ReactFlow>
      <GraphLegend />
    </div>
  );
}
