import { ReactFlowProvider } from '@xyflow/react';

import { TopBar } from './layout/TopBar';
import { LeftRail } from './layout/LeftRail';
import { RightPanel } from './layout/RightPanel';
import { FlowCanvas } from './FlowCanvas';

export default function App() {
  return (
    <ReactFlowProvider>
      <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
        <TopBar />
        <div style={{ flex: 1, display: 'flex' }}>
          <LeftRail />
          <div style={{ flex: 1 }}>
            <FlowCanvas />
          </div>
          <RightPanel />
        </div>
      </div>
    </ReactFlowProvider>
  );
}
