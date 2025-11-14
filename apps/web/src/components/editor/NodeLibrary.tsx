'use client';

import { Search, Radio, Filter, Sparkles, Waves, Settings2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';

interface NodeType {
  id: string;
  name: string;
  category: string;
  icon: React.ReactNode;
  color: string;
}

const nodeTypes: NodeType[] = [
  { id: 'oscillator', name: 'Oscillator', category: 'Sources', icon: <Radio />, color: 'synth' },
  { id: 'noise', name: 'Noise', category: 'Sources', icon: <Waves />, color: 'synth' },
  { id: 'filter', name: 'Filter', category: 'Processors', icon: <Filter />, color: 'filter' },
  {
    id: 'reverb',
    name: 'Reverb',
    category: 'Effects',
    icon: <Sparkles />,
    color: 'effect',
  },
  { id: 'lfo', name: 'LFO', category: 'Modulators', icon: <Waves />, color: 'modulation' },
  { id: 'gain', name: 'Gain', category: 'Utilities', icon: <Settings2 />, color: 'utility' },
];

const categories = ['All', 'Sources', 'Processors', 'Effects', 'Modulators', 'Utilities'];

export function NodeLibrary() {
  return (
    <div className="flex h-full flex-col">
      <div className="border-b p-4">
        <h2 className="mb-3 text-sm font-semibold">Node Library</h2>
        <div className="relative">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search nodes..." className="pl-8" />
        </div>
      </div>

      <div className="flex gap-1 border-b p-2">
        {categories.map((category) => (
          <button
            key={category}
            className="rounded px-2 py-1 text-xs hover:bg-accent"
            onClick={() => {}}
          >
            {category}
          </button>
        ))}
      </div>

      <ScrollArea className="flex-1">
        <div className="space-y-1 p-2">
          {nodeTypes.map((node) => (
            <button
              key={node.id}
              className="flex w-full items-center gap-3 rounded p-2 text-left hover:bg-accent"
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData('application/node-type', node.id);
                e.dataTransfer.effectAllowed = 'copy';
              }}
            >
              <div className={`rounded bg-${node.color} p-1.5 text-white`}>
                {node.icon}
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium">{node.name}</div>
                <div className="text-xs text-muted-foreground">{node.category}</div>
              </div>
            </button>
          ))}
        </div>
      </ScrollArea>

      <div className="border-t p-4">
        <p className="text-xs text-muted-foreground">
          Drag nodes onto the canvas to add them to your plugin
        </p>
      </div>
    </div>
  );
}
