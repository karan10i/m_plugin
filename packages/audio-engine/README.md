# Audio Engine Package

Core audio processing engine for the Plugin Web platform.

## Overview

This package provides the low-level audio processing infrastructure built on Web Audio API and AudioWorklet. It includes:

- Audio context management
- Custom audio nodes (oscillators, filters, effects, modulators)
- Signal flow graph execution
- Parameter automation system
- AudioWorklet processors for low-latency DSP

## Architecture

```
audio-engine/
├── src/
│   ├── core/
│   │   ├── AudioContextManager.ts    # Singleton audio context
│   │   ├── AudioGraph.ts             # Signal flow graph
│   │   └── ParameterManager.ts       # Parameter automation
│   ├── nodes/
│   │   ├── sources/                  # Oscillator, Noise, Sampler
│   │   ├── processors/               # Filter, EQ, Compressor
│   │   ├── effects/                  # Reverb, Delay, Distortion
│   │   ├── modulators/               # LFO, Envelope, ADSR
│   │   └── utilities/                # Mixer, Gain, Pan
│   ├── worklets/
│   │   ├── OscillatorWorklet.ts      # Custom oscillator processor
│   │   ├── FilterWorklet.ts          # Custom filter processor
│   │   └── ...
│   ├── types/
│   │   └── index.ts                  # TypeScript type definitions
│   └── index.ts                      # Public API exports
```

## Usage

```typescript
import { AudioContextManager, AudioGraph, OscillatorNode } from '@plugin-web/audio-engine';

// Initialize audio context
const audioManager = AudioContextManager.getInstance();
await audioManager.initialize();

// Create audio graph
const graph = new AudioGraph(audioManager.context);

// Add nodes
const osc = graph.addNode(new OscillatorNode('osc1', { frequency: 440 }));
const output = graph.addNode(new OutputNode('output'));

// Connect nodes
graph.connect(osc.id, output.id);

// Start playback
graph.start();
```

## Node Types

### Sources
- **Oscillator**: Sine, triangle, square, sawtooth waveforms
- **Noise**: White, pink, brown noise generators
- **Sampler**: Audio file playback with loop points

### Processors
- **Filter**: Lowpass, highpass, bandpass, notch (Moog, Ladder, SVF)
- **EQ**: Parametric and graphic equalizers
- **Compressor**: Dynamics processing with attack/release
- **Limiter**: Brick-wall limiting

### Effects
- **Reverb**: Algorithmic and convolution reverb
- **Delay**: Tap delay, ping-pong, feedback
- **Chorus**: Stereo chorus with depth/rate
- **Distortion**: Waveshaping, saturation, bit crushing

### Modulators
- **LFO**: Low-frequency oscillator for parameter modulation
- **Envelope**: ADSR envelope generator
- **Step Sequencer**: Pattern-based modulation

## Performance

- AudioWorklet-based processing for < 5ms latency
- Efficient parameter automation (no clicks/pops)
- Support for 32+ simultaneous voices (polyphony)
- Optimized for 44.1kHz, 48kHz, 96kHz sample rates

## Development

```bash
# Build the package
npm run build

# Watch mode for development
npm run dev

# Type checking
npm run type-check

# Run tests
npm run test
```
