import { useAppStore } from '../store';
import { Button } from '@/components/ui/button';

export function TopBar() {
  const addNode = useAppStore((s) => s.addNode);

  return (
    <div className="h-12 bg-black text-white flex items-center px-4 justify-between">
      <div className="font-semibold">Frontend Intern Task</div>

      <Button size="sm" onClick={addNode}>
        Add Node
      </Button>
    </div>
  );
}
