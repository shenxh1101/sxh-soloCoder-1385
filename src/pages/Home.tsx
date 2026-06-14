import { useState } from "react";
import WaveformCanvas from "@/components/WaveformCanvas";
import WaveSliders from "@/components/WaveSliders";
import NoiseControls from "@/components/NoiseControls";
import PresetButtons from "@/components/PresetButtons";
import ExportPanel from "@/components/ExportPanel";
import StatusBar from "@/components/StatusBar";
import { useSignalStore } from "@/store/useSignalStore";
import { Brain, Layers, Info } from "lucide-react";

interface FrequencyBarProps {
  label: string;
  range: string;
  color: "pink" | "purple" | "orange";
}

function FrequencyBar({ label, range, color }: FrequencyBarProps) {
  const colorMap = {
    pink: {
      bar: "bg-accent-pink",
      glow: "shadow-glow-pink",
      text: "text-accent-pink",
    },
    purple: {
      bar: "bg-accent-purple",
      glow: "shadow-glow-purple",
      text: "text-accent-purple",
    },
    orange: {
      bar: "bg-accent-orange",
      glow: "shadow-glow-orange",
      text: "text-accent-orange",
    },
  };

  const c = colorMap[color];
  const currentIntensity = useSignalStore((s) => {
    if (color === "pink") return s.config.waves.theta;
    if (color === "purple") return s.config.waves.alpha;
    return s.config.waves.beta;
  });

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs">
        <span className={`font-semibold ${c.text}`}>{label}</span>
        <span className="text-white/40 font-mono">{range}</span>
      </div>
      <div className="h-10 bg-bg-tertiary/50 rounded-lg overflow-hidden border border-white/5 relative">
        <div
          className={`h-full ${c.bar} ${c.glow} transition-all duration-300 rounded-r-lg`}
          style={{ width: `${currentIntensity}%`, opacity: 0.85 }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`font-mono font-bold text-sm ${c.text} drop-shadow-lg`}>
            {currentIntensity}%
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [showIndividualWaves, setShowIndividualWaves] = useState(true);
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="min-h-screen w-full grid-bg">
      <div className="min-h-screen w-full bg-gradient-to-b from-transparent via-bg-primary/50 to-bg-primary">
        <div className="max-w-[1600px] mx-auto p-6 space-y-5">
          <header className="flex items-center justify-between animate-fade-in-up">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-green/30 to-accent-purple/30 border border-accent-green/30 flex items-center justify-center glow-border-green">
                  <Brain className="w-7 h-7 text-accent-green" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent-green rounded-full animate-pulse" />
              </div>
              <div>
                <h1 className="font-display text-2xl font-bold text-accent-green neon-text-green tracking-wider">
                  EEG SIGNAL SIMULATOR
                </h1>
                <p className="text-sm text-white/50 mt-0.5">
                  脑电波信号模拟器 · 教育版
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowIndividualWaves(!showIndividualWaves)}
                className={`control-btn flex items-center gap-2 ${
                  showIndividualWaves ? "border-accent-purple/50 text-accent-purple" : ""
                }`}
              >
                <Layers className="w-4 h-4" />
                <span className="text-xs">显示分量</span>
              </button>
              <button
                onClick={() => setShowInfo(!showInfo)}
                className={`control-btn flex items-center gap-2 ${
                  showInfo ? "border-accent-cyan/50 text-accent-cyan" : ""
                }`}
              >
                <Info className="w-4 h-4" />
                <span className="text-xs">说明</span>
              </button>
            </div>
          </header>

          {showInfo && (
            <div className="glass-panel p-5 animate-fade-in-up">
              <div className="grid grid-cols-4 gap-6 text-sm">
                <div>
                  <h4 className="font-display font-bold text-accent-purple neon-text-purple mb-2">
                    α 阿尔法波 8-13Hz
                  </h4>
                  <p className="text-white/60 leading-relaxed">
                    出现在放松闭眼的清醒状态，代表大脑处于平静、放空的休息模式。常见于冥想和深呼吸时。
                  </p>
                </div>
                <div>
                  <h4 className="font-display font-bold text-accent-orange neon-text-orange mb-2">
                    β 贝塔波 14-30Hz
                  </h4>
                  <p className="text-white/60 leading-relaxed">
                    出现在高度专注、逻辑思考和焦虑紧张状态。代表大脑皮层处于活跃的工作模式。
                  </p>
                </div>
                <div>
                  <h4 className="font-display font-bold text-accent-pink neon-text-pink mb-2">
                    θ 西塔波 4-7Hz
                  </h4>
                  <p className="text-white/60 leading-relaxed">
                    出现在困倦、浅睡和深度冥想状态。代表意识与潜意识之间的过渡状态。
                  </p>
                </div>
                <div>
                  <h4 className="font-display font-bold text-accent-cyan mb-2">
                    💡 使用提示
                  </h4>
                  <p className="text-white/60 leading-relaxed">
                    调节滑块观察波形变化，点击预设快速切换状态。开启噪声和眼电伪迹可模拟真实采集环境，导出CSV用于算法测试。
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-[360px_1fr] gap-5">
            <div
              className="space-y-5 overflow-y-auto scrollbar-thin pr-1"
              style={{ maxHeight: "calc(100vh - 200px)" }}
            >
              <div style={{ animationDelay: "0.1s" }} className="animate-fade-in-up opacity-0">
                <PresetButtons />
              </div>
              <div style={{ animationDelay: "0.2s" }} className="animate-fade-in-up opacity-0">
                <WaveSliders />
              </div>
              <div style={{ animationDelay: "0.3s" }} className="animate-fade-in-up opacity-0">
                <NoiseControls />
              </div>
              <div style={{ animationDelay: "0.4s" }} className="animate-fade-in-up opacity-0">
                <ExportPanel />
              </div>
            </div>

            <div className="space-y-5">
              <div
                className="animate-fade-in-up opacity-0"
                style={{ animationDelay: "0.15s" }}
              >
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="font-display font-bold text-lg text-white/90 flex items-center gap-2">
                    <span className="w-2 h-6 bg-accent-green rounded-full" />
                    实时波形显示
                  </h2>
                  <div className="flex items-center gap-4 text-xs font-mono">
                    <div className="flex items-center gap-1.5">
                      <span className="w-4 h-0.5 bg-accent-green rounded-full inline-block shadow-glow" />
                      <span className="text-white/60">合成信号</span>
                    </div>
                    {showIndividualWaves && (
                      <>
                        <div className="flex items-center gap-1.5">
                          <span className="w-4 h-0.5 bg-accent-purple/60 rounded-full inline-block" />
                          <span className="text-white/60">α波</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="w-4 h-0.5 bg-accent-orange/60 rounded-full inline-block" />
                          <span className="text-white/60">β波</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="w-4 h-0.5 bg-accent-pink/60 rounded-full inline-block" />
                          <span className="text-white/60">θ波</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
                <div className="h-[420px]">
                  <WaveformCanvas showIndividualWaves={showIndividualWaves} />
                </div>
              </div>

              <div
                className="animate-fade-in-up opacity-0"
                style={{ animationDelay: "0.3s" }}
              >
                <StatusBar />
              </div>

              <div
                className="glass-panel p-5 animate-fade-in-up opacity-0"
                style={{ animationDelay: "0.4s" }}
              >
                <h3 className="font-display font-bold text-sm text-white/70 mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent-cyan rounded-full" />
                  信号成分频谱分布
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  <FrequencyBar label="θ 西塔" range="4-7 Hz" color="pink" />
                  <FrequencyBar label="α 阿尔法" range="8-13 Hz" color="purple" />
                  <FrequencyBar label="β 贝塔" range="14-30 Hz" color="orange" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
