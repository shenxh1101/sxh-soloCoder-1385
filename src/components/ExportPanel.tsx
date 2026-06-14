import { useState } from "react";
import { useSignalStore } from "@/store/useSignalStore";
import { SignalEngine } from "@/engine/SignalEngine";
import { downloadCSV } from "@/utils/csvExporter";
import { Download, Loader2, Check } from "lucide-react";

const SAMPLE_RATE_OPTIONS = [128, 256, 512, 1024];
const DURATION_OPTIONS = [5, 10, 30, 60];

export default function ExportPanel() {
  const signalConfig = useSignalStore((s) => s.config);
  const exportConfig = useSignalStore((s) => s.exportConfig);
  const setExportConfig = useSignalStore((s) => s.setExportConfig);

  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    setExportSuccess(false);

    try {
      await new Promise((resolve) => setTimeout(resolve, 300));

      const engine = new SignalEngine(signalConfig);
      const data = engine.generateExportData(exportConfig);
      downloadCSV(data, signalConfig, exportConfig);

      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 2000);
    } catch (error) {
      console.error("Export failed:", error);
    } finally {
      setIsExporting(false);
    }
  };

  const totalSamples = exportConfig.sampleRate * exportConfig.duration;
  const estimatedSize = (totalSamples * 7 * 12 / 1024).toFixed(1);

  return (
    <div className="glass-panel p-5 space-y-4">
      <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
        <Download className="w-5 h-5 text-accent-green" />
        数据导出
      </h3>

      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-xs text-white/60">采样率 (Hz)</label>
          <div className="grid grid-cols-4 gap-2">
            {SAMPLE_RATE_OPTIONS.map((rate) => (
              <button
                key={rate}
                onClick={() => setExportConfig({ sampleRate: rate })}
                className={`
                  py-2 px-1 rounded-lg text-sm font-mono transition-all duration-200 border
                  ${exportConfig.sampleRate === rate
                    ? "bg-accent-green/20 border-accent-green/50 text-accent-green"
                    : "bg-bg-tertiary/50 border-white/10 text-white/70 hover:border-white/20"
                  }
                `}
              >
                {rate}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs text-white/60">时长 (秒)</label>
          <div className="grid grid-cols-4 gap-2">
            {DURATION_OPTIONS.map((dur) => (
              <button
                key={dur}
                onClick={() => setExportConfig({ duration: dur })}
                className={`
                  py-2 px-1 rounded-lg text-sm font-mono transition-all duration-200 border
                  ${exportConfig.duration === dur
                    ? "bg-accent-green/20 border-accent-green/50 text-accent-green"
                    : "bg-bg-tertiary/50 border-white/10 text-white/70 hover:border-white/20"
                  }
                `}
              >
                {dur}s
              </button>
            ))}
          </div>
        </div>

        <div className="bg-bg-tertiary/40 rounded-lg p-3 space-y-1.5 text-xs font-mono">
          <div className="flex justify-between">
            <span className="text-white/50">采样点数</span>
            <span className="text-white/90">{totalSamples.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/50">预估大小</span>
            <span className="text-white/90">~{estimatedSize} KB</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/50">格式</span>
            <span className="text-accent-green">CSV</span>
          </div>
        </div>

        <button
          onClick={handleExport}
          disabled={isExporting}
          className={`
            w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2
            transition-all duration-300
            ${exportSuccess
              ? "bg-green-500/20 border border-green-500/50 text-green-400"
              : "bg-accent-green/20 border border-accent-green/50 text-accent-green hover:bg-accent-green/30 hover:shadow-glow active:scale-98"
            }
            ${isExporting ? "opacity-60 cursor-not-allowed" : ""}
          `}
        >
          {isExporting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              正在生成...
            </>
          ) : exportSuccess ? (
            <>
              <Check className="w-4 h-4" />
              导出成功
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              导出 CSV
            </>
          )}
        </button>
      </div>
    </div>
  );
}
