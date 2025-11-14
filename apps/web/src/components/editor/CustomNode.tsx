'use client';

import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Radio, Filter, Sparkles, Waves, Settings2 } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  oscillator: <Radio className="h-4 w-4" />,
  filter: <Filter className="h-4 w-4" />,
  reverb: <Sparkles className="h-4 w-4" />,
  lfo: <Waves className="h-4 w-4" />,
  gain: <Settings2 className="h-4 w-4" />,
};

const colorMap: Record<string, string> = {
  oscillator: 'bg-blue-500',
  filter: 'bg-green-500',
  reverb: 'bg-purple-500',
  lfo: 'bg-orange-500',
  gain: 'bg-gray-500',
};

export const CustomNode = memo(({ data, selected }: NodeProps) => {
  const nodeType = data.nodeType || 'oscillator';
  const icon = iconMap[nodeType] || <Radio className="h-4 w-4" />;
  const color = colorMap[nodeType] || 'bg-blue-500';

  return (
    <div
      className={`min-w-[180px] rounded-lg border-2 bg-card shadow-lg transition-all ${
        selected ? 'border-primary shadow-xl' : 'border-border'
      }`}
    >
      {/* Input Handle */}
      <Handle
        type="target"
        position={Position.Left}
        className="!h-3 !w-3 !bg-white !border-2 !border-border"
      />

      {/* Node Header */}
      <div className={`flex items-center gap-2 rounded-t-md ${color} p-2 text-white`}>
        {icon}
        <span className="text-sm font-medium">{data.label}</span>
      </div>

      {/* Node Content */}
      <div className="space-y-2 p-3">
        {data.parameters?.map((param: any, index: number) => (
          <div key={index} className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">{param.name}</span>
            <span className="font-mono">{param.value}</span>
          </div>
        ))}
        {(!data.parameters || data.parameters.length === 0) && (
          <p className="text-xs text-muted-foreground">No parameters</p>
        )}
      </div>

      {/* Output Handle */}
      <Handle
        type="source"
        position={Position.Right}
        className="!h-3 !w-3 !bg-white !border-2 !border-border"
      />
    </div>
  );
});

CustomNode.displayName = 'CustomNode';
