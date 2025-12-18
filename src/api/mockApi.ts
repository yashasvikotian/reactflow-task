import type { Node, Edge } from '@xyflow/react';

export type App = {
  id: string;
  name: string;
};

export const mockApps: App[] = [
  { id: 'app-1', name: 'Payments App' },
  { id: 'app-2', name: 'Orders App' },
];

export function fetchApps(): Promise<App[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockApps), 500);
  });
}

export function fetchGraph(appId: string): Promise<{
  nodes: Node[];
  edges: Edge[];
}> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        nodes: [
          {
            id: '1',
            position: { x: 0, y: 0 },
            data: { label: 'Service A', status: 'healthy', load: 50 },
            style: { borderColor: 'green', borderWidth: 2 },
          },
          {
            id: '2',
            position: { x: 200, y: 120 },
            data: { label: 'Service B', status: 'degraded', load: 40 },
            style: { borderColor: 'orange', borderWidth: 2 },
          },
          {
            id: '3',
            position: { x: 420, y: 0 },
            data: { label: 'Database', status: 'down', load: 20 },
            style: { borderColor: 'red', borderWidth: 2 },
          },
        ],
        edges: [
          { id: 'e1', source: '1', target: '2' },
          { id: 'e2', source: '2', target: '3' },
        ],
      });
    }, 700);
  });
}
