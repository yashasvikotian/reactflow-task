import { useAppStore } from '../store';

import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';

export function RightPanel() {
  const selectedNode = useAppStore((s) => s.selectedNode);

  if (!selectedNode) {
    return (
      <div className="p-4 text-sm text-muted-foreground">
        Select a node
      </div>
    );
  }

  const { label, status, load } = selectedNode.data as {
    label: string;
    status: 'healthy' | 'degraded' | 'down';
    load?: number;
  };

  return (
    <div className="p-4 space-y-4 text-sm w-72 border-l">
      <h3 className="text-lg font-semibold">Service Node</h3>

      <Badge>
        {status}
      </Badge>

      <Tabs defaultValue="config">
        <TabsList>
          <TabsTrigger value="config">Config</TabsTrigger>
          <TabsTrigger value="runtime">Runtime</TabsTrigger>
        </TabsList>

        <TabsContent value="config" className="space-y-4">
          <div>
            <label className="text-sm font-medium">Node Name</label>
            <Input value={label} disabled />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Load</label>
            <Slider value={[load ?? 50]} max={100} step={1} />
            <Input value={load ?? 50} disabled />
          </div>
        </TabsContent>

        <TabsContent value="runtime">
          <p className="text-muted-foreground">
            Runtime metrics coming soon…
          </p>
        </TabsContent>
      </Tabs>
    </div>
  );
}
