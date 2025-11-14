/**
 * AudioContextManager - Singleton for managing Web Audio API context
 * Handles initialization, state management, and ensures single context instance
 */
export class AudioContextManager {
  private static instance: AudioContextManager;
  private audioContext: AudioContext | null = null;
  private isInitialized = false;

  private constructor() {}

  static getInstance(): AudioContextManager {
    if (!AudioContextManager.instance) {
      AudioContextManager.instance = new AudioContextManager();
    }
    return AudioContextManager.instance;
  }

  /**
   * Initialize the audio context
   * Must be called from user interaction (click, tap) due to browser autoplay policies
   */
  async initialize(): Promise<void> {
    if (this.isInitialized && this.audioContext) {
      return;
    }

    try {
      this.audioContext = new AudioContext({
        latencyHint: 'interactive', // Optimize for low latency
        sampleRate: 48000, // 48kHz default
      });

      // Resume context if suspended (browser autoplay policy)
      if (this.audioContext.state === 'suspended') {
        await this.audioContext.resume();
      }

      this.isInitialized = true;
      console.log(
        `AudioContext initialized: ${this.audioContext.sampleRate}Hz, ${this.audioContext.state}`
      );
    } catch (error) {
      console.error('Failed to initialize AudioContext:', error);
      throw error;
    }
  }

  /**
   * Get the audio context instance
   */
  get context(): AudioContext {
    if (!this.audioContext) {
      throw new Error('AudioContext not initialized. Call initialize() first.');
    }
    return this.audioContext;
  }

  /**
   * Get current time from audio context
   */
  get currentTime(): number {
    return this.context.currentTime;
  }

  /**
   * Get sample rate
   */
  get sampleRate(): number {
    return this.context.sampleRate;
  }

  /**
   * Resume audio context (if suspended)
   */
  async resume(): Promise<void> {
    if (this.audioContext && this.audioContext.state === 'suspended') {
      await this.audioContext.resume();
    }
  }

  /**
   * Suspend audio context (pause all audio processing)
   */
  async suspend(): Promise<void> {
    if (this.audioContext && this.audioContext.state === 'running') {
      await this.audioContext.suspend();
    }
  }

  /**
   * Close audio context (cleanup)
   */
  async close(): Promise<void> {
    if (this.audioContext) {
      await this.audioContext.close();
      this.audioContext = null;
      this.isInitialized = false;
    }
  }

  /**
   * Check if context is initialized
   */
  get initialized(): boolean {
    return this.isInitialized;
  }

  /**
   * Get audio context state
   */
  get state(): AudioContextState {
    return this.audioContext?.state || 'suspended';
  }
}
