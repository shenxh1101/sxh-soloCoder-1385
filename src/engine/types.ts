export interface WaveParams {
  alpha: number;
  beta: number;
  theta: number;
}

export interface NoiseParams {
  enabled: boolean;
  intensity: number;
}

export interface EOGParams {
  enabled: boolean;
  amplitude: number;
  frequency: number;
}

export interface SignalConfig {
  waves: WaveParams;
  noise: NoiseParams;
  eog: EOGParams;
}

export interface Preset {
  name: string;
  label: string;
  config: SignalConfig;
  description: string;
}

export interface ExportConfig {
  sampleRate: number;
  duration: number;
}

export interface SamplePoint {
  timestamp: number;
  value: number;
  alpha: number;
  beta: number;
  theta: number;
  noise: number;
  eog: number;
}

export const WAVE_FREQUENCIES = {
  alpha: 10,
  beta: 20,
  theta: 5,
} as const;

export const PRESETS: Preset[] = [
  {
    name: "focus",
    label: "专注状态",
    description: "高贝塔波，低西塔波",
    config: {
      waves: { alpha: 30, beta: 80, theta: 10 },
      noise: { enabled: false, intensity: 10 },
      eog: { enabled: false, amplitude: 20, frequency: 10 },
    },
  },
  {
    name: "relax",
    label: "放松状态",
    description: "高阿尔法波，中等其他波",
    config: {
      waves: { alpha: 80, beta: 25, theta: 30 },
      noise: { enabled: true, intensity: 15 },
      eog: { enabled: false, amplitude: 20, frequency: 10 },
    },
  },
  {
    name: "drowsy",
    label: "困倦状态",
    description: "高西塔波，低贝塔波",
    config: {
      waves: { alpha: 40, beta: 15, theta: 75 },
      noise: { enabled: true, intensity: 20 },
      eog: { enabled: true, amplitude: 35, frequency: 15 },
    },
  },
];

export const DEFAULT_CONFIG: SignalConfig = PRESETS[1].config;

export const DEFAULT_EXPORT_CONFIG: ExportConfig = {
  sampleRate: 256,
  duration: 10,
};
