import {
  ReactFlow,
  Background,
  Controls,
  BackgroundVariant,
  useReactFlow,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useEffect } from 'react';

import { useAppStore } from './store';
import { useGraph } from './api/queries';

export function FlowCanvas() {
  const selectedAppId = useAppStore((s) => s.selectedAppId);
  const setSelectedNode = useAppStore((s) => s.setSelectedNode);
  const storeNodes = useAppStore((s) => s.nodes);
  const { fitView } = useReactFlow();

  const { data, isLoading, isError } = useGraph(selectedAppId);

  const nodes = storeNodes.length > 0 ? storeNodes : data?.nodes ?? [];
  const edges = data?.edges ?? [];

  useEffect(() => {
    fitView();
  }, [nodes, fitView]);

  if (isLoading) return <div className="p-4">Loading graph…</div>;
  if (isError) return <div className="p-4 text-red-500">Error loading graph</div>;

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodeClick={(_, node) => setSelectedNode(node)}
      fitView
    >
      <Background variant={BackgroundVariant.Dots} gap={16} />
      <Controls />
    </ReactFlow>
  );
}
