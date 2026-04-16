import { useReducer, useEffect } from 'react';
import { AppContext, appReducer, initialState } from './store';
import { mockGraph } from './data/mockData';
import { Sidebar } from './components/sidebar/Sidebar';
import { Toolbar } from './components/Toolbar';
import { GraphCanvas } from './components/graph/GraphCanvas';
import { CatalogView } from './components/CatalogView';
import { PlaybookView } from './components/PlaybookView';
import { DetailPanel } from './components/panels/DetailPanel';

export default function App() {
  const [state, dispatch] = useReducer(appReducer, {
    ...initialState,
    entities: mockGraph.entities,
    edges: mockGraph.edges,
  });

  useEffect(() => {
    // Placeholder: in production, replace with buildGraphFromSources()
    // to ingest real Obsidian vault and GitHub data
  }, []);

  return (
    <AppContext value={{ state, dispatch }}>
      <div className="flex h-screen w-screen overflow-hidden bg-surface">
        <Sidebar />
        <div className="flex flex-col flex-1 min-w-0">
          <Toolbar />
          <div className="flex-1 min-h-0">
            {state.viewMode === 'graph' && <GraphCanvas />}
            {state.viewMode === 'catalog' && <CatalogView />}
            {state.viewMode === 'playbook' && <PlaybookView />}
          </div>
        </div>
        {state.selectedEntityId && <DetailPanel />}
      </div>
    </AppContext>
  );
}
