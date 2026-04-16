import { createContext, useContext } from 'react';
import type {
  ExplorerEntity,
  GraphEdge,
  ViewMode,
  DetailTab,
  SourceFilter,
  StatusFilter,
  EntityType,
} from './types';

export interface AppState {
  entities: ExplorerEntity[];
  edges: GraphEdge[];
  selectedEntityId: string | null;
  viewMode: ViewMode;
  detailTab: DetailTab;
  sourceFilter: SourceFilter;
  statusFilter: StatusFilter;
  typeFilter: EntityType | 'all';
  searchQuery: string;
  traceMode: boolean;
  sidebarCollapsed: boolean;
}

export type AppAction =
  | { type: 'SELECT_ENTITY'; id: string | null }
  | { type: 'SET_VIEW_MODE'; mode: ViewMode }
  | { type: 'SET_DETAIL_TAB'; tab: DetailTab }
  | { type: 'SET_SOURCE_FILTER'; filter: SourceFilter }
  | { type: 'SET_STATUS_FILTER'; filter: StatusFilter }
  | { type: 'SET_TYPE_FILTER'; filter: EntityType | 'all' }
  | { type: 'SET_SEARCH'; query: string }
  | { type: 'TOGGLE_TRACE' }
  | { type: 'TOGGLE_SIDEBAR' };

export const initialState: AppState = {
  entities: [],
  edges: [],
  selectedEntityId: null,
  viewMode: 'graph',
  detailTab: 'overview',
  sourceFilter: 'all',
  statusFilter: 'all',
  typeFilter: 'all',
  searchQuery: '',
  traceMode: false,
  sidebarCollapsed: false,
};

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SELECT_ENTITY':
      return { ...state, selectedEntityId: action.id, detailTab: 'overview' };
    case 'SET_VIEW_MODE':
      return { ...state, viewMode: action.mode };
    case 'SET_DETAIL_TAB':
      return { ...state, detailTab: action.tab };
    case 'SET_SOURCE_FILTER':
      return { ...state, sourceFilter: action.filter };
    case 'SET_STATUS_FILTER':
      return { ...state, statusFilter: action.filter };
    case 'SET_TYPE_FILTER':
      return { ...state, typeFilter: action.filter };
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.query };
    case 'TOGGLE_TRACE':
      return { ...state, traceMode: !state.traceMode };
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarCollapsed: !state.sidebarCollapsed };
    default:
      return state;
  }
}

export const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}>({ state: initialState, dispatch: () => {} });

export function useApp() {
  return useContext(AppContext);
}
