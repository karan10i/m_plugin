import { AudioNodeBase, AudioNodeType, Port, NodeParameter } from '../../types';

/**
 * CustomOscillatorNode - Audio source generating periodic waveforms
 * Renamed to avoid conflict with Web Audio API's OscillatorNode
 */
export class CustomOscillatorNode implements AudioNodeBase {
  id: string;
  type: AudioNodeType = 'oscillator';
  name: string;
  inputs: Port[] = [];
  outputs: Port[] = [{ name: 'output', type: 'audio', label: 'Audio Out' }];
  parameters: NodeParameter[];
  audioNode?: AudioNode;
  position?: { x: number; y: number };
  bypassed = false;

  private oscillator: OscillatorNode | null = null;
  private gainNode: GainNode | null = null;
  private context: AudioContext;

  constructor(
    id: string,
    context: AudioContext,
    options: {
      frequency?: number;
      waveform?: OscillatorType;
      detune?: number;
    } = {}
  ) {
    this.id = id;
    this.name = `Oscillator ${id}`;
    this.context = context;

    this.parameters = [
      {
        name: 'frequency',
        value: options.frequency || 440,
        min: 20,
        max: 20000,
        default: 440,
        unit: 'Hz',
        step: 1,
        label: 'Frequency',
      },
      {
        name: 'detune',
        value: options.detune || 0,
        min: -1200,
        max: 1200,
        default: 0,
        unit: 'cents',
        step: 1,
        label: 'Detune',
      },
      {
        name: 'waveform',
        value: this.waveformToNumber(options.waveform || 'sine'),
        min: 0,
        max: 3,
        default: 0,
        step: 1,
        label: 'Waveform',
      },
    ];

    this.initialize();
  }

  private waveformToNumber(waveform: OscillatorType): number {
    const map: Record<OscillatorType, number> = {
      sine: 0,
      triangle: 1,
      square: 2,
      sawtooth: 3,
      custom: 4,
    };
    return map[waveform] || 0;
  }

  private numberToWaveform(num: number): OscillatorType {
    const waveforms: OscillatorType[] = ['sine', 'triangle', 'square', 'sawtooth'];
    return waveforms[Math.floor(num)] || 'sine';
  }

  private initialize(): void {
    this.oscillator = this.context.createOscillator();
    this.gainNode = this.context.createGain();

    const freqParam = this.parameters.find((p) => p.name === 'frequency');
    const detuneParam = this.parameters.find((p) => p.name === 'detune');
    const waveformParam = this.parameters.find((p) => p.name === 'waveform');

    if (freqParam) {
      this.oscillator.frequency.value = freqParam.value;
    }
    if (detuneParam) {
      this.oscillator.detune.value = detuneParam.value;
    }
    if (waveformParam) {
      this.oscillator.type = this.numberToWaveform(waveformParam.value);
    }

    this.oscillator.connect(this.gainNode);
    this.oscillator.start();

    // Store gainNode as the public audio node for connections
    this.audioNode = this.gainNode as AudioNode;
  }

  setParameter(name: string, value: number): void {
    const param = this.parameters.find((p) => p.name === name);
    if (!param) return;

    param.value = Math.max(param.min, Math.min(param.max, value));

    if (!this.oscillator) return;

    switch (name) {
      case 'frequency':
        this.oscillator.frequency.setValueAtTime(value, this.context.currentTime);
        break;
      case 'detune':
        this.oscillator.detune.setValueAtTime(value, this.context.currentTime);
        break;
      case 'waveform':
        this.oscillator.type = this.numberToWaveform(value);
        break;
    }
  }

  getParameter(name: string): number | undefined {
    return this.parameters.find((p) => p.name === name)?.value;
  }

  dispose(): void {
    if (this.oscillator) {
      this.oscillator.stop();
      this.oscillator.disconnect();
    }
    if (this.gainNode) {
      this.gainNode.disconnect();
    }
  }
}
