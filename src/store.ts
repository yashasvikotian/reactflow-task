import { create } from 'zustand';
import type { Node } from '@xyflow/react';

type AppState = {
  selectedAppId: string;
  selectedNode: Node | null;

  nodes: Node[];

  setSelectedNode: (node: Node | null) => void;
  addNode: () => void;
};

export const useAppStore = create<AppState>((set, get) => ({
  selectedAppId: 'app-1',
  selectedNode: null,

  nodes: [],

  setSelectedNode: (node) => set({ selectedNode: node }),

  addNode: () => {
    const id = crypto.randomUUID();

    const newNode: Node = {
      id,
      position: { x: Math.random() * 400, y: Math.random() * 300 },
      data: {
        label: `New Service`,
        status: 'healthy',
        load: 50,
      },
      style: { borderColor: 'green', borderWidth: 2 },
    };

    set({ nodes: [...get().nodes, newNode] });
  },
}));
