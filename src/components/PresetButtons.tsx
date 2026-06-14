import { useSignalStore } from "@/store/useSignalStore";
import { PRESETS } from "@/engine/types";
import { Target, Coffee, Moon } from "lucide-react";

export default function PresetButtons() {
  const currentConfig = useSignalStore((s) => s.config);
  const setConfig = useSignalStore((s) => s.setConfig);

  const presetIcons = {
    focus: Target,
    relax: Coffee,
    drowsy: Moon,
  };

  const presetColors = {
    focus: "text-accent-orange border-accent-orange/50 hover:bg-accent-orange/10 hover:shadow-glow-orange",
    relax: "text-accent-green border-accent-green/50 hover:bg-accent-green/10 hover:shadow-glow",
    drowsy: "text-accent-purple border-accent-purple/50 hover:bg-accent-purple/10 hover:shadow-glow-purple",
  };

  const isActive = (presetConfig: typeof PRESETS[0]["config"]) => {
    return (
      JSON.stringify(presetConfig.waves) === JSON.stringify(currentConfig.waves) &&
      JSON.stringify(presetConfig.noise) === JSON.stringify(currentConfig.noise) &&
      JSON.stringify(presetConfig.eog) === JSON.stringify(currentConfig.eog)
    );
  };

  return (
    <div className="glass-panel p-5 space-y-4">
      <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
        <span className="text-xl">⚡</span>
        快速预设
      </h3>
      <div className="grid grid-cols-3 gap-3">
        {PRESETS.map((preset) => {
          const Icon = presetIcons[preset.name as keyof typeof presetIcons];
          const active = isActive(preset.config);
          return (
            <button
              key={preset.name}
              onClick={() => setConfig(preset.config)}
              className={`
                relative flex flex-col items-center gap-2 p-4 rounded-xl
                border transition-all duration-300
                ${active ? presetColors[preset.name as keyof typeof presetColors] + " scale-105" : "border-white/10 hover:" + presetColors[preset.name as keyof typeof presetColors]}
                ${active ? "bg-white/5" : "bg-bg-tertiary/30"}
              `}
            >
              {active && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent-green rounded-full animate-pulse" />
              )}
              <Icon className={`w-6 h-6 ${active ? "" : "text-white/60"}`} />
              <span className={`text-sm font-semibold ${active ? "" : "text-white/70"}`}>
                {preset.label}
              </span>
              <span className="text-[10px] text-white/40 text-center leading-tight">
                {preset.description}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
