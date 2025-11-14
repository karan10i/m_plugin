/**
 * Type definitions for audio engine
 */

export type PortType = 'audio' | 'cv' | 'midi' | 'trigger';

export type AudioNodeType =
  | 'oscillator'
  | 'noise'
  | 'sampler'
  | 'filter'
  | 'eq'
  | 'compressor'
  | 'limiter'
  | 'reverb'
  | 'delay'
  | 'distortion'
  | 'chorus'
  | 'lfo'
  | 'envelope'
  | 'mixer'
  | 'gain'
  | 'pan'
  | 'output';

export interface Port {
  name: string;
  type: PortType;
  label?: string;
}

export interface NodeParameter {
  name: string;
  value: number;
  min: number;
  max: number;
  default: number;
  unit?: string;
  step?: number;
  label?: string;
}

export interface AudioNodeBase {
  id: string;
  type: AudioNodeType;
  name: string;
  inputs: Port[];
  outputs: Port[];
  parameters: NodeParameter[];
  audioNode?: AudioNode;
  position?: { x: number; y: number };
  bypassed?: boolean;
}

export interface NodeConnection {
  from: string;
  to: string;
  fromPort: string;
  toPort: string;
}

export interface PluginState {
  nodes: AudioNodeBase[];
  connections: NodeConnection[];
  metadata?: {
    name: string;
    description?: string;
    author?: string;
    version?: string;
  };
}

export interface MIDIEvent {
  type: 'noteon' | 'noteoff' | 'cc' | 'pitchbend';
  note?: number;
  velocity?: number;
  controller?: number;
  value?: number;
  timestamp: number;
}
