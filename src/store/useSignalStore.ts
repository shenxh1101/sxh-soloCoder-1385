import { create } from "zustand";
import {
  SignalConfig,
  ExportConfig,
  DEFAULT_CONFIG,
  DEFAULT_EXPORT_CONFIG,
  SamplePoint,
} from "../engine/types";

interface SignalStore {
  config: SignalConfig;
  exportConfig: ExportConfig;
  latestSample: SamplePoint | null;
  isPaused: boolean;

  setWaveIntensity: (
    wave: keyof SignalConfig["waves"],
    value: number
  ) => void;
  setNoiseEnabled: (enabled: boolean) => void;
  setNoiseIntensity: (intensity: number) => void;
  setEOGEnabled: (enabled: boolean) => void;
  setEOGAmplitude: (amplitude: number) => void;
  setEOGFrequency: (frequency: number) => void;
  setConfig: (config: SignalConfig) => void;
  setExportConfig: (config: Partial<ExportConfig>) => void;
  setLatestSample: (sample: SamplePoint) => void;
  togglePause: () => void;
}

export const useSignalStore = create<SignalStore>((set) => ({
  config: DEFAULT_CONFIG,
  exportConfig: DEFAULT_EXPORT_CONFIG,
  latestSample: null,
  isPaused: false,

  setWaveIntensity: (wave, value) =>
    set((state) => ({
      config: {
        ...state.config,
        waves: { ...state.config.waves, [wave]: value },
      },
    })),

  setNoiseEnabled: (enabled) =>
    set((state) => ({
      config: {
        ...state.config,
        noise: { ...state.config.noise, enabled },
      },
    })),

  setNoiseIntensity: (intensity) =>
    set((state) => ({
      config: {
        ...state.config,
        noise: { ...state.config.noise, intensity },
      },
    })),

  setEOGEnabled: (enabled) =>
    set((state) => ({
      config: {
        ...state.config,
        eog: { ...state.config.eog, enabled },
      },
    })),

  setEOGAmplitude: (amplitude) =>
    set((state) => ({
      config: {
        ...state.config,
        eog: { ...state.config.eog, amplitude },
      },
    })),

  setEOGFrequency: (frequency) =>
    set((state) => ({
      config: {
        ...state.config,
        eog: { ...state.config.eog, frequency },
      },
    })),

  setConfig: (config) => set({ config }),

  setExportConfig: (config) =>
    set((state) => ({
      exportConfig: { ...state.exportConfig, ...config },
    })),

  setLatestSample: (sample) => set({ latestSample: sample }),

  togglePause: () => set((state) => ({ isPaused: !state.isPaused })),
}));
