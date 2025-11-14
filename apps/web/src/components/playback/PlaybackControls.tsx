'use client';

import { Play, Pause, Square, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function PlaybackControls() {
  return (
    <div className="flex items-center gap-4 border-b p-4">
      <div className="flex items-center gap-2">
        <Button size="icon" variant="outline">
          <Play className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="outline">
          <Pause className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="outline">
          <Square className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">Tempo:</span>
        <input
          type="number"
          defaultValue={120}
          className="w-16 rounded border bg-background px-2 py-1 text-sm"
        />
        <span className="text-xs text-muted-foreground">BPM</span>
      </div>

      <div className="flex flex-1 items-center gap-2">
        <Volume2 className="h-4 w-4 text-muted-foreground" />
        <input
          type="range"
          min="0"
          max="100"
          defaultValue="75"
          className="flex-1"
        />
        <span className="text-xs text-muted-foreground">-2dB</span>
      </div>

      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <div>
          CPU: <span className="font-mono">12%</span>
        </div>
        <div>
          Latency: <span className="font-mono">1.2ms</span>
        </div>
      </div>
    </div>
  );
}
