import {
  SignalConfig,
  WAVE_FREQUENCIES,
  SamplePoint,
  ExportConfig,
} from "./types";

const BASE_AMPLITUDE = 50;

export class SignalEngine {
  private config: SignalConfig;
  private time: number = 0;
  private eogNextBlinkTime: number = 0;
  private eogCurrentBlinkStart: number = -1;

  constructor(config: SignalConfig) {
    this.config = JSON.parse(JSON.stringify(config));
    this.scheduleNextBlink();
  }

  public updateConfig(config: SignalConfig): void {
    this.config = JSON.parse(JSON.stringify(config));
  }

  private gaussianRandom(): number {
    let u = 0,
      v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  }

  private scheduleNextBlink(): void {
    const intervalSeconds = 60 / Math.max(1, this.config.eog.frequency);
    this.eogNextBlinkTime = this.time + intervalSeconds * (0.5 + Math.random());
  }

  private computeAlpha(t: number): number {
    const amplitude = (this.config.waves.alpha / 100) * BASE_AMPLITUDE;
    return amplitude * Math.sin(2 * Math.PI * WAVE_FREQUENCIES.alpha * t);
  }

  private computeBeta(t: number): number {
    const amplitude = (this.config.waves.beta / 100) * BASE_AMPLITUDE;
    return amplitude * Math.sin(2 * Math.PI * WAVE_FREQUENCIES.beta * t);
  }

  private computeTheta(t: number): number {
    const amplitude = (this.config.waves.theta / 100) * BASE_AMPLITUDE;
    return amplitude * Math.sin(2 * Math.PI * WAVE_FREQUENCIES.theta * t);
  }

  private computeNoise(): number {
    if (!this.config.noise.enabled) return 0;
    const amplitude = (this.config.noise.intensity / 100) * BASE_AMPLITUDE * 0.5;
    return this.gaussianRandom() * amplitude;
  }

  private computeEOG(t: number): number {
    if (!this.config.eog.enabled) return 0;

    if (this.eogCurrentBlinkStart === -1 && t >= this.eogNextBlinkTime) {
      this.eogCurrentBlinkStart = t;
    }

    if (this.eogCurrentBlinkStart !== -1) {
      const elapsed = t - this.eogCurrentBlinkStart;
      const blinkDuration = 0.25;

      if (elapsed < blinkDuration) {
        const normalized = elapsed / blinkDuration;
        const gaussian = Math.exp(-Math.pow((normalized - 0.5) * 4, 2));
        const amplitude = (this.config.eog.amplitude / 100) * BASE_AMPLITUDE * 3;
        return gaussian * amplitude;
      } else {
        this.eogCurrentBlinkStart = -1;
        this.scheduleNextBlink();
      }
    }

    return 0;
  }

  public sample(dt: number): SamplePoint {
    this.time += dt;

    const alpha = this.computeAlpha(this.time);
    const beta = this.computeBeta(this.time);
    const theta = this.computeTheta(this.time);
    const noise = this.computeNoise();
    const eog = this.computeEOG(this.time);
    const value = alpha + beta + theta + noise + eog;

    return {
      timestamp: this.time,
      value,
      alpha,
      beta,
      theta,
      noise,
      eog,
    };
  }

  public reset(): void {
    this.time = 0;
    this.eogCurrentBlinkStart = -1;
    this.scheduleNextBlink();
  }

  public getTime(): number {
    return this.time;
  }

  public generateExportData(exportConfig: ExportConfig): SamplePoint[] {
    const savedTime = this.time;
    const savedBlinkStart = this.eogCurrentBlinkStart;
    const savedBlinkTime = this.eogNextBlinkTime;

    this.reset();

    const dt = 1 / exportConfig.sampleRate;
    const totalSamples = exportConfig.sampleRate * exportConfig.duration;
    const data: SamplePoint[] = [];

    for (let i = 0; i < totalSamples; i++) {
      data.push(this.sample(dt));
    }

    this.time = savedTime;
    this.eogCurrentBlinkStart = savedBlinkStart;
    this.eogNextBlinkTime = savedBlinkTime;

    return data;
  }
}
