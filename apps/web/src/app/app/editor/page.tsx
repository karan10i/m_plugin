'use client';

import { NodeGraphCanvas } from '@/components/editor/NodeGraphCanvas';
import { NodeLibrary } from '@/components/editor/NodeLibrary';
import { NodeProperties } from '@/components/editor/NodeProperties';
import { EditorToolbar } from '@/components/editor/EditorToolbar';
import { PlaybackControls } from '@/components/playback/PlaybackControls';
import { Visualization } from '@/components/visualization/Visualization';

export default function EditorPage() {
  return (
    <div className="flex h-full w-full flex-col bg-background">
      {/* Top Toolbar */}
      <EditorToolbar />

      {/* Main Editor Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Node Library */}
        <div className="w-64 border-r bg-card">
          <NodeLibrary />
        </div>

        {/* Center - Canvas */}
        <div className="flex flex-1 flex-col">
          <div className="flex-1">
            <NodeGraphCanvas />
          </div>

          {/* Bottom - Playback & Visualization */}
          <div className="border-t bg-card">
            <PlaybackControls />
            <Visualization />
          </div>
        </div>

        {/* Right Sidebar - Properties Panel */}
        <div className="w-80 border-l bg-card">
          <NodeProperties />
        </div>
      </div>
    </div>
  );
}
