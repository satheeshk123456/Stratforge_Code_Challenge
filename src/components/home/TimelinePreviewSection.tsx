import { useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { getHistory } from '../../services/api';
import { formatDateShort } from '../../utils/format';
import SectionReveal from '../ui/SectionReveal';

export default function TimelinePreviewSection() {
  const fetcher = useCallback(() => getHistory(), []);
  const { data: events, loading } = useFetch(fetcher);

  const preview = events?.slice(0, 4) ?? [];

  if (loading || preview.length === 0) return null;

  return (
    <section className="py-24 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <div className="flex items-center justify-between mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-[#00b4d8]/30" />
                <span className="text-[10px] tracking-[0.4em] uppercase text-[#00b4d8]/60">Milestones</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Defining Moments</h2>
            </div>
            <Link to="/history" className="hidden md:flex items-center gap-2 text-sm text-white/30 hover:text-white/60 transition-colors">
              Full Timeline →
            </Link>
          </div>
        </SectionReveal>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#00b4d8]/30 via-[#00b4d8]/10 to-transparent" />

          <div className="space-y-8">
            {preview.map((event, i) => (
              <SectionReveal key={event.id} delay={i * 0.1}>
                <div className={`relative flex items-start gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 w-2 h-2 rounded-full bg-[#00b4d8] -translate-x-1/2 mt-2 ring-4 ring-black" />

                  <div className="hidden md:block flex-1" />

                  <div className="flex-1 ml-12 md:ml-0 md:max-w-[calc(50%-2rem)]">
                    <div className="glass rounded-xl p-5 border border-white/5 hover:border-white/10 transition-all duration-300 group">
                      <div className="text-[10px] tracking-[0.2em] uppercase text-[#00b4d8]/50 mb-2">
                        {formatDateShort(event.event_date_utc)}
                      </div>
                      <h3 className="text-sm font-semibold text-white/90 mb-2 group-hover:text-white transition-colors">
                        {event.title}
                      </h3>
                      <p className="text-xs text-white/35 leading-relaxed line-clamp-2">{event.details}</p>
                      {event.links.article && (
                        <a
                          href={event.links.article}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-1 text-[10px] tracking-wide text-[#00b4d8]/40 hover:text-[#00b4d8] transition-colors"
                        >
                          Read Article ↗
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>

        <SectionReveal delay={0.4}>
          <div className="mt-12 text-center">
            <Link
              to="/history"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/10 text-white/50 text-sm rounded-full hover:border-white/30 hover:text-white/80 transition-all duration-200"
            >
              View Full History →
            </Link>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
