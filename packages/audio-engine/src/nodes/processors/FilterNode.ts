import { AudioNodeBase, AudioNodeType, Port, NodeParameter } from '../../types';

/**
 * CustomFilterNode - Audio filter for frequency shaping
 * Renamed to avoid conflict with potential Web Audio API types
 */
export class CustomFilterNode implements AudioNodeBase {
  id: string;
  type: AudioNodeType = 'filter';
  name: string;
  inputs: Port[] = [{ name: 'input', type: 'audio', label: 'Audio In' }];
  outputs: Port[] = [{ name: 'output', type: 'audio', label: 'Audio Out' }];
  parameters: NodeParameter[];
  audioNode?: BiquadFilterNode;
  position?: { x: number; y: number };
  bypassed = false;

  private filter: BiquadFilterNode;
  private context: AudioContext;

  constructor(
    id: string,
    context: AudioContext,
    options: {
      type?: BiquadFilterType;
      frequency?: number;
      q?: number;
      gain?: number;
    } = {}
  ) {
    this.id = id;
    this.name = `Filter ${id}`;
    this.context = context;

    this.parameters = [
      {
        name: 'frequency',
        value: options.frequency || 1000,
        min: 20,
        max: 20000,
        default: 1000,
        unit: 'Hz',
        step: 1,
        label: 'Cutoff',
      },
      {
        name: 'q',
        value: options.q || 1,
        min: 0.001,
        max: 100,
        default: 1,
        step: 0.01,
        label: 'Resonance',
      },
      {
        name: 'gain',
        value: options.gain || 0,
        min: -40,
        max: 40,
        default: 0,
        unit: 'dB',
        step: 0.1,
        label: 'Gain',
      },
      {
        name: 'type',
        value: this.filterTypeToNumber(options.type || 'lowpass'),
        min: 0,
        max: 7,
        default: 0,
        step: 1,
        label: 'Filter Type',
      },
    ];

    this.filter = context.createBiquadFilter();
    this.initialize();
    this.audioNode = this.filter;
  }

  private filterTypeToNumber(type: BiquadFilterType): number {
    const map: Record<BiquadFilterType, number> = {
      lowpass: 0,
      highpass: 1,
      bandpass: 2,
      lowshelf: 3,
      highshelf: 4,
      peaking: 5,
      notch: 6,
      allpass: 7,
    };
    return map[type] || 0;
  }

  private numberToFilterType(num: number): BiquadFilterType {
    const types: BiquadFilterType[] = [
      'lowpass',
      'highpass',
      'bandpass',
      'lowshelf',
      'highshelf',
      'peaking',
      'notch',
      'allpass',
    ];
    return types[Math.floor(num)] || 'lowpass';
  }

  private initialize(): void {
    const freqParam = this.parameters.find((p) => p.name === 'frequency');
    const qParam = this.parameters.find((p) => p.name === 'q');
    const gainParam = this.parameters.find((p) => p.name === 'gain');
    const typeParam = this.parameters.find((p) => p.name === 'type');

    if (freqParam) {
      this.filter.frequency.value = freqParam.value;
    }
    if (qParam) {
      this.filter.Q.value = qParam.value;
    }
    if (gainParam) {
      this.filter.gain.value = gainParam.value;
    }
    if (typeParam) {
      this.filter.type = this.numberToFilterType(typeParam.value);
    }
  }

  setParameter(name: string, value: number): void {
    const param = this.parameters.find((p) => p.name === name);
    if (!param) return;

    param.value = Math.max(param.min, Math.min(param.max, value));

    switch (name) {
      case 'frequency':
        this.filter.frequency.setValueAtTime(value, this.context.currentTime);
        break;
      case 'q':
        this.filter.Q.setValueAtTime(value, this.context.currentTime);
        break;
      case 'gain':
        this.filter.gain.setValueAtTime(value, this.context.currentTime);
        break;
      case 'type':
        this.filter.type = this.numberToFilterType(value);
        break;
    }
  }

  getParameter(name: string): number | undefined {
    return this.parameters.find((p) => p.name === name)?.value;
  }

  dispose(): void {
    this.filter.disconnect();
  }
}
