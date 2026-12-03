import { useEffect, useState } from "react";
import { upcomingStart } from "../data/editions";

interface CountdownProps {
  /** ISO com fuso. null, inválido ou no passado → nada é renderizado. */
  startsAt: string | null;
  label: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
}

const MINUTE_MS = 60_000;

function diff(target: Date): TimeLeft | null {
  const ms = target.getTime() - Date.now();
  if (ms <= 0) return null;
  return {
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor((ms / 3_600_000) % 24),
    minutes: Math.floor((ms / MINUTE_MS) % 60),
  };
}

/**
 * Contagem regressiva anti-obsolescência: só existe enquanto houver uma data
 * futura. Ao zerar, some sozinha — nunca exibe "00 00 00".
 */
export function Countdown({ startsAt, label }: CountdownProps) {
  const target = upcomingStart(startsAt);
  const [left, setLeft] = useState<TimeLeft | null>(() => (target ? diff(target) : null));

  useEffect(() => {
    const start = upcomingStart(startsAt);
    if (!start) return;
    const tick = () => setLeft(diff(start));
    tick();
    const timer = setInterval(tick, MINUTE_MS / 4);
    return () => clearInterval(timer);
  }, [startsAt]);

  if (!target || !left) return null;

  const units = [
    { value: left.days, unit: "dias" },
    { value: left.hours, unit: "horas" },
    { value: left.minutes, unit: "min" },
  ];

  return (
    <div className="w-full" role="timer" aria-live="off">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/90 mb-3">{label}</p>
      <div className="grid grid-cols-3 gap-2">
        {units.map(({ value, unit }) => (
          <div key={unit} className="flex flex-col items-center justify-center rounded-2xl py-4 px-2 dhe-glass">
            <span className="text-2xl sm:text-3xl font-extrabold leading-none text-white tabular-nums">
              {String(value).padStart(2, "0")}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/85 mt-2">{unit}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
