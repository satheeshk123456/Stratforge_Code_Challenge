import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import PageLayout from '../components/layout/PageLayout';
import { useFetch } from '../hooks/useFetch';
import { getHistory } from '../services/api';
import { formatDate } from '../utils/format';
import SearchBar from '../components/ui/SearchBar';
import ErrorState from '../components/ui/ErrorState';
import SectionReveal from '../components/ui/SectionReveal';

export default function HistoryPage() {
  const fetcher = useCallback(() => getHistory(), []);
  const { data: events, loading, error, refetch } = useFetch(fetcher);
  const [search, setSearch] = useState('');

  const filtered = events?.filter((e) =>
    e.title.toLowerCase().includes(search.toLowerCase()) ||
    e.details.toLowerCase().includes(search.toLowerCase())
  ) ?? [];

  return (
    <PageLayout>
      <div className="min-h-screen pt-24 pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <SectionReveal>
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-[#00b4d8]/30" />
                <span className="text-[10px] tracking-[0.4em] uppercase text-[#00b4d8]/60">Timeline</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">History</h1>
              <p className="mt-3 text-sm text-white/35 max-w-lg">
                The milestones and breakthroughs that shaped the new space age.
              </p>
            </div>
          </SectionReveal>

          {/* Search */}
          <SectionReveal delay={0.1}>
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search events…"
              className="max-w-sm mb-12"
            />
          </SectionReveal>

          {/* Loading */}
          {loading && (
            <div className="space-y-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full skeleton" />
                    <div className="w-px flex-1 bg-white/5 mt-2" />
                  </div>
                  <div className="flex-1 pb-8 space-y-2">
                    <div className="skeleton h-3 w-24 rounded" />
                    <div className="skeleton h-5 w-3/4 rounded" />
                    <div className="skeleton h-3 w-full rounded" />
                    <div className="skeleton h-3 w-5/6 rounded" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {error && <ErrorState message={error} onRetry={refetch} />}

          {!loading && !error && filtered.length === 0 && (
            <div className="text-center py-24 text-white/30 text-sm">No events found.</div>
          )}

          {!loading && !error && filtered.length > 0 && (
            <div className="relative">
              {/* Spine */}
              <div className="absolute left-[5px] top-0 bottom-0 w-px bg-gradient-to-b from-[#00b4d8]/40 via-[#00b4d8]/10 to-transparent" />

              <div className="space-y-0">
                {filtered.map((event, i) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: Math.min(i * 0.04, 0.5), duration: 0.5 }}
                    className="relative flex gap-8 pb-10 group"
                  >
                    {/* Dot */}
                    <div className="relative flex-shrink-0 mt-1.5 z-10">
                      <div className="w-[11px] h-[11px] rounded-full bg-black border-2 border-[#00b4d8]/35 group-hover:border-[#00b4d8] transition-colors duration-300" />
                    </div>

                    {/* Card */}
                    <div className="flex-1 glass rounded-xl p-6 border border-white/5 hover:border-white/10 transition-all duration-300 group-hover:-translate-y-0.5">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <span className="text-[10px] tracking-[0.3em] uppercase text-[#00b4d8]/50 font-medium">
                          {formatDate(event.event_date_utc)}
                        </span>
                        {event.links.article && (
                          <a
                            href={event.links.article}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-shrink-0 text-[10px] tracking-wide text-white/20 hover:text-[#00b4d8]/60 transition-colors"
                          >
                            Article ↗
                          </a>
                        )}
                      </div>

                      <h3 className="text-base font-semibold text-white/90 mb-2 group-hover:text-white transition-colors leading-snug">
                        {event.title}
                      </h3>

                      <p className="text-sm text-white/40 leading-relaxed">{event.details}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
}
