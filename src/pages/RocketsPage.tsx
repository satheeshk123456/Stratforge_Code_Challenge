import { useState, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageLayout from '../components/layout/PageLayout';
import { useFetch } from '../hooks/useFetch';
import { getRockets } from '../services/api';
import { formatCurrency, formatDate } from '../utils/format';
import SearchBar from '../components/ui/SearchBar';
import Badge from '../components/ui/Badge';
import SkeletonCard from '../components/ui/SkeletonCard';
import ErrorState from '../components/ui/ErrorState';
import SectionReveal from '../components/ui/SectionReveal';

type SortKey = 'name' | 'first_flight' | 'success_rate_pct' | 'cost_per_launch';

export default function RocketsPage() {
  const fetcher = useCallback(() => getRockets(), []);
  const { data: rockets, loading, error, refetch } = useFetch(fetcher);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortKey>('first_flight');
  const [filterActive, setFilterActive] = useState<'all' | 'active' | 'retired'>('all');

  const filtered = useMemo(() => {
    if (!rockets) return [];
    return rockets
      .filter((r) => {
        const matchSearch = r.name.toLowerCase().includes(search.toLowerCase());
        const matchActive =
          filterActive === 'all' ||
          (filterActive === 'active' && r.active) ||
          (filterActive === 'retired' && !r.active);
        return matchSearch && matchActive;
      })
      .sort((a, b) => {
        if (sort === 'name') return a.name.localeCompare(b.name);
        if (sort === 'first_flight') return a.first_flight.localeCompare(b.first_flight);
        if (sort === 'success_rate_pct') return b.success_rate_pct - a.success_rate_pct;
        if (sort === 'cost_per_launch') return a.cost_per_launch - b.cost_per_launch;
        return 0;
      });
  }, [rockets, search, sort, filterActive]);

  return (
    <PageLayout>
      <div className="min-h-screen pt-24 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <SectionReveal>
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-[#00b4d8]/30" />
                <span className="text-[10px] tracking-[0.4em] uppercase text-[#00b4d8]/60">Fleet</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">Rockets</h1>
              <p className="mt-3 text-sm text-white/35 max-w-lg">
                The vehicles that carry humanity's ambitions to orbit and beyond.
              </p>
            </div>
          </SectionReveal>

          {/* Controls */}
          <SectionReveal delay={0.1}>
            <div className="flex flex-col sm:flex-row gap-4 mb-10 flex-wrap">
              <SearchBar
                value={search}
                onChange={setSearch}
                placeholder="Search rockets…"
                className="flex-1 max-w-sm"
              />

              <div className="flex items-center gap-2">
                {(['all', 'active', 'retired'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilterActive(f)}
                    className={`px-4 py-2 rounded-full text-xs tracking-wide uppercase transition-all duration-200 ${
                      filterActive === f
                        ? 'bg-white/10 text-white border border-white/20'
                        : 'text-white/30 hover:text-white/60 border border-transparent'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white/60 focus:outline-none focus:border-[#00b4d8]/40 cursor-pointer"
              >
                <option value="first_flight">Sort: First Flight</option>
                <option value="name">Sort: Name</option>
                <option value="success_rate_pct">Sort: Success Rate</option>
                <option value="cost_per_launch">Sort: Cost</option>
              </select>
            </div>
          </SectionReveal>

          {/* Grid */}
          {loading && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          )}

          {error && <ErrorState message={error} onRetry={refetch} />}

          {!loading && !error && filtered.length === 0 && (
            <div className="text-center py-24 text-white/30 text-sm">No rockets found.</div>
          )}

          {!loading && !error && filtered.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((rocket, i) => (
                <motion.div
                  key={rocket.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link to={`/rockets/${rocket.id}`} className="group block h-full">
                    <div className="h-full glass rounded-2xl overflow-hidden border border-white/5 hover:border-white/15 transition-all duration-300 hover:-translate-y-1">
                      {/* Image */}
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#0a0a0f]">
                        {rocket.flickr_images[0] ? (
                          <img
                            src={rocket.flickr_images[0]}
                            alt={rocket.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <svg className="w-12 h-12 text-white/10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                            </svg>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                        <div className="absolute top-3 right-3">
                          <Badge variant={rocket.active ? 'success' : 'neutral'}>
                            {rocket.active ? 'Active' : 'Retired'}
                          </Badge>
                        </div>
                      </div>

                      {/* Info */}
                      <div className="p-5 space-y-3">
                        <div>
                          <h3 className="text-base font-bold text-white group-hover:text-[#00b4d8] transition-colors duration-200">
                            {rocket.name}
                          </h3>
                          <p className="text-[10px] tracking-[0.15em] uppercase text-white/30 mt-0.5">{rocket.type}</p>
                        </div>

                        <p className="text-xs text-white/40 leading-relaxed line-clamp-2">{rocket.description}</p>

                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <div>
                            <div className="text-[9px] tracking-wide uppercase text-white/20">First Flight</div>
                            <div className="text-xs text-white/60 mt-0.5">{formatDate(rocket.first_flight)}</div>
                          </div>
                          <div>
                            <div className="text-[9px] tracking-wide uppercase text-white/20">Cost / Launch</div>
                            <div className="text-xs text-white/60 mt-0.5">{formatCurrency(rocket.cost_per_launch)}</div>
                          </div>
                        </div>

                        {/* Success rate bar */}
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[9px] tracking-wide uppercase text-white/20">Success Rate</span>
                            <span className="text-[10px] text-white/50">{rocket.success_rate_pct}%</span>
                          </div>
                          <div className="h-0.5 bg-white/5 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#00b4d8] rounded-full transition-all duration-1000"
                              style={{ width: `${rocket.success_rate_pct}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
}
