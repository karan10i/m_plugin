'use client';

import { Sliders } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

export function NodeProperties() {
  return (
    <div className="flex h-full flex-col">
      <div className="border-b p-4">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <Sliders className="h-4 w-4" />
          Properties
        </h2>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4">
          <div className="rounded-lg border bg-muted/50 p-6 text-center">
            <p className="text-sm text-muted-foreground">
              Select a node to edit its properties
            </p>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
