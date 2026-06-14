import { useSignalStore } from "@/store/useSignalStore";
import { Pause, Play, Activity } from "lucide-react";
import { useEffect, useState } from "react";

export default function StatusBar() {
  const isPaused = useSignalStore((s) => s.isPaused);
  const togglePause = useSignalStore((s) => s.togglePause);
  const latestSample = useSignalStore((s) => s.latestSample);
  const config = useSignalStore((s) => s.config);

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("zh-CN", { hour12: false });
  };

  const signalValue = latestSample ? latestSample.value.toFixed(2) : "0.00";
  const totalIntensity = config.waves.alpha + config.waves.beta + config.waves.theta;

  return (
    <div className="glass-panel px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${isPaused ? "bg-yellow-500" : "bg-accent-green animate-pulse"}`} />
          <span className="text-sm font-mono text-white/70">
            {isPaused ? "已暂停" : "采集中"}
          </span>
        </div>

        <button
          onClick={togglePause}
          className="control-btn flex items-center gap-2"
        >
          {isPaused ? (
            <>
              <Play className="w-4 h-4 text-accent-green" />
              <span>继续</span>
            </>
          ) : (
            <>
              <Pause className="w-4 h-4 text-accent-orange" />
              <span>暂停</span>
            </>
          )}
        </button>

        <div className="h-6 w-px bg-white/10" />

        <div className="flex items-center gap-4 text-sm font-mono">
          <div className="flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-accent-green" />
            <span className="text-white/50">信号:</span>
            <span className="text-accent-green neon-text-green w-16 text-right">{signalValue} μV</span>
          </div>
          <div>
            <span className="text-white/50">总强度:</span>
            <span className="text-white/90 ml-1">{totalIntensity}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-accent-purple inline-block" />
            <span className="text-white/50">α</span>
            <span className="text-accent-purple">{config.waves.alpha}%</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-accent-orange inline-block" />
            <span className="text-white/50">β</span>
            <span className="text-accent-orange">{config.waves.beta}%</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-accent-pink inline-block" />
            <span className="text-white/50">θ</span>
            <span className="text-accent-pink">{config.waves.theta}%</span>
          </div>
        </div>

        <div className="h-6 w-px bg-white/10" />

        <div className="font-mono text-sm text-white/60">
          {formatTime(currentTime)}
        </div>
      </div>
    </div>
  );
}
