import { useSignalStore } from "@/store/useSignalStore";
import { Sparkles, Eye } from "lucide-react";

export default function NoiseControls() {
  const noiseEnabled = useSignalStore((s) => s.config.noise.enabled);
  const noiseIntensity = useSignalStore((s) => s.config.noise.intensity);
  const eogEnabled = useSignalStore((s) => s.config.eog.enabled);
  const eogAmplitude = useSignalStore((s) => s.config.eog.amplitude);
  const eogFrequency = useSignalStore((s) => s.config.eog.frequency);

  const setNoiseEnabled = useSignalStore((s) => s.setNoiseEnabled);
  const setNoiseIntensity = useSignalStore((s) => s.setNoiseIntensity);
  const setEOGEnabled = useSignalStore((s) => s.setEOGEnabled);
  const setEOGAmplitude = useSignalStore((s) => s.setEOGAmplitude);
  const setEOGFrequency = useSignalStore((s) => s.setEOGFrequency);

  return (
    <div className="glass-panel p-5 space-y-5">
      <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-accent-cyan" />
        信号干扰
      </h3>

      <div className="space-y-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className={`w-2.5 h-2.5 rounded-full ${
                  noiseEnabled ? "bg-accent-cyan animate-pulse" : "bg-white/20"
                }`}
              />
              <span className="font-medium text-sm text-white/90">高斯白噪声</span>
            </div>
            <button
              onClick={() => setNoiseEnabled(!noiseEnabled)}
              className={`toggle-btn ${
                noiseEnabled ? "bg-accent-cyan/30 border-accent-cyan/50" : "bg-bg-tertiary"
              }`}
            >
              <div
                className={`toggle-knob ${
                  noiseEnabled ? "left-6 bg-accent-cyan" : "left-0.5"
                }`}
              />
            </button>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-white/50">强度</span>
              <span className="font-mono text-accent-cyan">{noiseIntensity}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={noiseIntensity}
              onChange={(e) => setNoiseIntensity(Number(e.target.value))}
              disabled={!noiseEnabled}
              className={`slider-noise ${!noiseEnabled ? "opacity-40" : ""}`}
            />
          </div>
        </div>

        <div className="h-px bg-white/5" />

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className={`w-2.5 h-2.5 rounded-full ${
                  eogEnabled ? "bg-red-500 animate-pulse" : "bg-white/20"
                }`}
              />
              <div className="flex items-center gap-1">
                <Eye className="w-4 h-4 text-white/70" />
                <span className="font-medium text-sm text-white/90">眼电伪迹 EOG</span>
              </div>
            </div>
            <button
              onClick={() => setEOGEnabled(!eogEnabled)}
              className={`toggle-btn ${
                eogEnabled ? "bg-red-500/30 border-red-500/50" : "bg-bg-tertiary"
              }`}
            >
              <div
                className={`toggle-knob ${
                  eogEnabled ? "left-6 bg-red-500" : "left-0.5"
                }`}
              />
            </button>
          </div>
          <div className="space-y-3">
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-white/50">幅度</span>
                <span className="font-mono text-red-400">{eogAmplitude}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={eogAmplitude}
                onChange={(e) => setEOGAmplitude(Number(e.target.value))}
                disabled={!eogEnabled}
                className={`slider-eog ${!eogEnabled ? "opacity-40" : ""}`}
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-white/50">频率</span>
                <span className="font-mono text-red-400">{eogFrequency} 次/分钟</span>
              </div>
              <input
                type="range"
                min={1}
                max={60}
                value={eogFrequency}
                onChange={(e) => setEOGFrequency(Number(e.target.value))}
                disabled={!eogEnabled}
                className={`slider-eog ${!eogEnabled ? "opacity-40" : ""}`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
