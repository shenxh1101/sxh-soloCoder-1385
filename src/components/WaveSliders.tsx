import { useSignalStore } from "@/store/useSignalStore";
import { Activity, Zap, Brain } from "lucide-react";

interface WaveSliderProps {
  name: keyof typeof waveInfo;
}

const waveInfo = {
  alpha: {
    label: "阿尔法波 Alpha",
    freq: "8-13 Hz",
    desc: "放松、闭眼清醒状态",
    color: "purple",
    sliderClass: "slider-alpha",
    textClass: "text-accent-purple",
    glowClass: "neon-text-purple",
  },
  beta: {
    label: "贝塔波 Beta",
    freq: "14-30 Hz",
    desc: "专注、思考、焦虑状态",
    color: "orange",
    sliderClass: "slider-beta",
    textClass: "text-accent-orange",
    glowClass: "neon-text-orange",
  },
  theta: {
    label: "西塔波 Theta",
    freq: "4-7 Hz",
    desc: "困倦、浅睡、冥想状态",
    color: "pink",
    sliderClass: "slider-theta",
    textClass: "text-accent-pink",
    glowClass: "neon-text-pink",
  },
} as const;

function WaveSlider({ name }: WaveSliderProps) {
  const info = waveInfo[name];
  const value = useSignalStore((s) => s.config.waves[name]);
  const setWaveIntensity = useSignalStore((s) => s.setWaveIntensity);

  const IconComponent = name === "alpha" ? Brain : name === "beta" ? Zap : Activity;

  return (
    <div className="space-y-3">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <IconComponent className={`w-4 h-4 ${info.textClass}`} />
          <div>
            <div className={`font-semibold text-sm ${info.textClass} ${info.glowClass}`}>
              {info.label}
            </div>
            <div className="text-xs text-white/50 font-mono">{info.freq}</div>
          </div>
        </div>
        <div className={`font-mono font-bold text-lg ${info.textClass} ${info.glowClass}`}>
          {value}
          <span className="text-xs text-white/40 ml-0.5">%</span>
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => setWaveIntensity(name, Number(e.target.value))}
        className={info.sliderClass}
      />
      <div className="text-xs text-white/40">{info.desc}</div>
    </div>
  );
}

export default function WaveSliders() {
  return (
    <div className="glass-panel p-5 space-y-6 glow-border-green">
      <h3 className="font-display font-bold text-lg text-accent-green neon-text-green flex items-center gap-2">
        <Activity className="w-5 h-5" />
        脑波成分控制
      </h3>
      <div className="space-y-6">
        <WaveSlider name="alpha" />
        <div className="h-px bg-white/5" />
        <WaveSlider name="beta" />
        <div className="h-px bg-white/5" />
        <WaveSlider name="theta" />
      </div>
    </div>
  );
}
