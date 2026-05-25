import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getNextLaunch } from '../../services/api';
import { getCountdown, formatDate } from '../../utils/format';
import type { Launch } from '../../types';
import SectionReveal from '../ui/SectionReveal';

interface TimeUnit {
  value: number;
  label: string;
}

function CountdownUnit({ value, label }: TimeUnit) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="w-20 h-20 md:w-24 md:h-24 glass rounded-xl flex items-center justify-center border border-white/8">
        <span className="text-3xl md:text-4xl font-bold tabular-nums text-white">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="text-[10px] tracking-[0.2em] uppercase text-white/30">{label}</span>
    </div>
  );
}

export default function CountdownSection() {
  const [launch, setLaunch] = useState<Launch | null>(null);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false });

  useEffect(() => {
    getNextLaunch().then(setLaunch).catch(() => null);
  }, []);

  const tick = useCallback(() => {
    if (launch) setCountdown(getCountdown(launch.date_utc));
  }, [launch]);

  useEffect(() => {
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [tick]);

  if (!launch) return null;

  return (
    <section className="relative py-24 px-6 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,82,136,0.12) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-4xl mx-auto text-center">
        <SectionReveal>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-8 bg-[#00b4d8]/30" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#00b4d8]/60">Next Mission</span>
            <div className="h-px w-8 bg-[#00b4d8]/30" />
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-white mb-2 tracking-tight">{launch.name}</h2>
          <p className="text-sm text-white/30 mb-12">
            {countdown.isPast ? 'Launched' : 'Launching'} · {formatDate(launch.date_utc)}
          </p>
        </SectionReveal>

        <SectionReveal delay={0.2}>
          {countdown.isPast ? (
            <div className="text-2xl text-white/40 font-light tracking-widest">LAUNCHED</div>
          ) : (
            <div className="flex items-start justify-center gap-4 md:gap-6">
              <CountdownUnit value={countdown.days}    label="Days"    />
              <div className="text-3xl text-white/20 mt-6">:</div>
              <CountdownUnit value={countdown.hours}   label="Hours"   />
              <div className="text-3xl text-white/20 mt-6">:</div>
              <CountdownUnit value={countdown.minutes} label="Minutes" />
              <div className="text-3xl text-white/20 mt-6">:</div>
              <CountdownUnit value={countdown.seconds} label="Seconds" />
            </div>
          )}
        </SectionReveal>

        <SectionReveal delay={0.4}>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            {launch.links.webcast && (
              <a
                href={launch.links.webcast}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-[#00b4d8]/10 border border-[#00b4d8]/20 text-[#00b4d8] text-sm rounded-full hover:bg-[#00b4d8]/20 transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Watch Webcast
              </a>
            )}
            <Link
              to={`/launches/${launch.id}`}
              className="text-sm text-white/40 hover:text-white/70 transition-colors underline underline-offset-4"
            >
              Mission Details →
            </Link>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
