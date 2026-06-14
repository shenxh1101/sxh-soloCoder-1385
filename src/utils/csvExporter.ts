import { SamplePoint, ExportConfig, SignalConfig } from "../engine/types";

export function generateCSV(
  data: SamplePoint[],
  signalConfig: SignalConfig,
  exportConfig: ExportConfig
): string {
  const header = [
    "timestamp_s",
    "signal_uv",
    "alpha_uv",
    "beta_uv",
    "theta_uv",
    "noise_uv",
    "eog_uv",
  ];

  const metaLines = [
    "# EEG Signal Simulator - Exported Data",
    `# Export Time: ${new Date().toISOString()}`,
    `# Sample Rate: ${exportConfig.sampleRate} Hz`,
    `# Duration: ${exportConfig.duration} s`,
    `# Total Samples: ${data.length}`,
    `# Alpha Intensity: ${signalConfig.waves.alpha}%`,
    `# Beta Intensity: ${signalConfig.waves.beta}%`,
    `# Theta Intensity: ${signalConfig.waves.theta}%`,
    `# Noise Enabled: ${signalConfig.noise.enabled}`,
    `# Noise Intensity: ${signalConfig.noise.intensity}%`,
    `# EOG Enabled: ${signalConfig.eog.enabled}`,
    `# EOG Amplitude: ${signalConfig.eog.amplitude}%`,
    `# EOG Frequency: ${signalConfig.eog.frequency} /min`,
    "",
  ];

  const rows = data.map((sample) => [
    sample.timestamp.toFixed(6),
    sample.value.toFixed(6),
    sample.alpha.toFixed(6),
    sample.beta.toFixed(6),
    sample.theta.toFixed(6),
    sample.noise.toFixed(6),
    sample.eog.toFixed(6),
  ]);

  return [...metaLines, header.join(","), ...rows.map((r) => r.join(","))].join(
    "\n"
  );
}

export function downloadCSV(
  data: SamplePoint[],
  signalConfig: SignalConfig,
  exportConfig: ExportConfig,
  filename?: string
): void {
  const csv = generateCSV(data, signalConfig, exportConfig);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const finalFilename =
    filename || `eeg_signal_${exportConfig.sampleRate}Hz_${exportConfig.duration}s.csv`;

  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", finalFilename);
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 100);
}
