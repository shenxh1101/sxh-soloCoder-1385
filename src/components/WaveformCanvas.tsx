import { useRef, useEffect, useCallback } from "react";
import { SignalEngine } from "@/engine/SignalEngine";
import { useSignalStore } from "@/store/useSignalStore";

const BUFFER_SIZE = 1024;
const SAMPLE_RATE = 256;
const DT = 1 / SAMPLE_RATE;

interface WaveformCanvasProps {
  showIndividualWaves?: boolean;
}

export default function WaveformCanvas({
  showIndividualWaves = true,
}: WaveformCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<SignalEngine | null>(null);
  const bufferRef = useRef<number[]>(new Array(BUFFER_SIZE).fill(0));
  const bufferAlphaRef = useRef<number[]>(new Array(BUFFER_SIZE).fill(0));
  const bufferBetaRef = useRef<number[]>(new Array(BUFFER_SIZE).fill(0));
  const bufferThetaRef = useRef<number[]>(new Array(BUFFER_SIZE).fill(0));
  const rafRef = useRef<number>(0);
  const accumulatorRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(performance.now());

  const config = useSignalStore((s) => s.config);
  const isPaused = useSignalStore((s) => s.isPaused);
  const setLatestSample = useSignalStore((s) => s.setLatestSample);

  useEffect(() => {
    if (!engineRef.current) {
      engineRef.current = new SignalEngine(config);
    } else {
      engineRef.current.updateConfig(config);
    }
  }, [config]);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = container.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.scale(dpr, dpr);
    }
  }, []);

  useEffect(() => {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, [resizeCanvas]);

  const drawGrid = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
    ctx.lineWidth = 1;

    const gridSizeX = w / 10;
    for (let i = 0; i <= 10; i++) {
      const x = i * gridSizeX;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }

    const gridSizeY = h / 8;
    for (let i = 0; i <= 8; i++) {
      const y = i * gridSizeY;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    ctx.strokeStyle = "rgba(0, 255, 136, 0.2)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
    ctx.font = "11px JetBrains Mono, monospace";
    ctx.fillText("0s", 4, h - 6);
    ctx.fillText(`${(BUFFER_SIZE / SAMPLE_RATE).toFixed(1)}s`, w - 36, h - 6);
    ctx.fillText("+", 4, 14);
    ctx.fillText("0", 4, h / 2 - 4);
    ctx.fillText("-", 4, h - 22);
  }, []);

  const drawWave = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      buffer: number[],
      color: string,
      w: number,
      h: number,
      amplitude: number = 200
    ) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.beginPath();

      const centerY = h / 2;
      const stepX = w / (BUFFER_SIZE - 1);

      for (let i = 0; i < BUFFER_SIZE; i++) {
        const x = i * stepX;
        const y = centerY - (buffer[i] / amplitude) * (h / 2 - 20);

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }

      ctx.stroke();

      ctx.shadowColor = color;
      ctx.shadowBlur = 8;
      ctx.stroke();
      ctx.shadowBlur = 0;
    },
    []
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const render = () => {
      const now = performance.now();
      const delta = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      if (!isPaused && engineRef.current) {
        accumulatorRef.current += delta;

        while (accumulatorRef.current >= DT) {
          const sample = engineRef.current.sample(DT);
          setLatestSample(sample);

          bufferRef.current.shift();
          bufferRef.current.push(sample.value);

          bufferAlphaRef.current.shift();
          bufferAlphaRef.current.push(sample.alpha);

          bufferBetaRef.current.shift();
          bufferBetaRef.current.push(sample.beta);

          bufferThetaRef.current.shift();
          bufferThetaRef.current.push(sample.theta);

          accumulatorRef.current -= DT;
        }
      }

      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      ctx.fillStyle = "rgba(10, 14, 26, 0.95)";
      ctx.fillRect(0, 0, w, h);

      drawGrid(ctx, w, h);

      if (showIndividualWaves) {
        drawWave(ctx, bufferAlphaRef.current, "rgba(99, 102, 241, 0.4)", w, h);
        drawWave(ctx, bufferBetaRef.current, "rgba(245, 158, 11, 0.4)", w, h);
        drawWave(ctx, bufferThetaRef.current, "rgba(236, 72, 153, 0.4)", w, h);
      }

      drawWave(ctx, bufferRef.current, "rgba(0, 255, 136, 1)", w, h, 250);

      rafRef.current = requestAnimationFrame(render);
    };

    lastTimeRef.current = performance.now();
    rafRef.current = requestAnimationFrame(render);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isPaused, showIndividualWaves, setLatestSample, drawGrid, drawWave]);

  return (
    <div ref={containerRef} className="w-full h-full relative overflow-hidden rounded-xl border border-white/10">
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40" />
      </div>
      {isPaused && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="text-accent-orange font-display text-2xl font-bold neon-text-orange">
            ⏸ 已暂停
          </div>
        </div>
      )}
    </div>
  );
}
