import { useState, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageLayout from '../components/layout/PageLayout';
import { useFetch } from '../hooks/useFetch';
import { getAllLaunches } from '../services/api';
import { formatDateShort, getLaunchStatusLabel } from '../utils/format';
import SearchBar from '../components/ui/SearchBar';
import Badge from '../components/ui/Badge';
import SkeletonCard from '../components/ui/SkeletonCard';
import ErrorState from '../components/ui/ErrorState';
import SectionReveal from '../components/ui/SectionReveal';

type FilterStatus = 'all' | 'success' | 'failed' | 'upcoming';
type SortKey = 'date_desc' | 'date_asc' | 'flight_number';

const PAGE_SIZE = 18;

export default function LaunchesPage() {
  const fetcher = useCallback(() => getAllLaunches(), []);
  const { data: launches, loading, error, refetch } = useFetch(fetcher);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [sort, setSort] = useState<SortKey>('date_desc');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (!launches) return [];
    return launches
      .filter((l) => {
        const matchSearch = l.name.toLowerCase().includes(search.toLowerCase());
        const matchFilter =
          filter === 'all' ||
          (filter === 'success'  && l.success === true) ||
          (filter === 'failed'   && l.success === false) ||
          (filter === 'upcoming' && l.upcoming);
        return matchSearch && matchFilter;
      })
      .sort((a, b) => {
        if (sort === 'date_desc')     return b.date_unix - a.date_unix;
        if (sort === 'date_asc')      return a.date_unix - b.date_unix;
        if (sort === 'flight_number') return b.flight_number - a.flight_number;
        return 0;
      });
  }, [launches, search, filter, sort]);

  const paginated = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = paginated.length < filtered.length;

  const statusVariant = (success: boolean | null, upcoming: boolean): 'success' | 'danger' | 'warning' | 'neutral' => {
    if (upcoming)         return 'warning';
    if (success === true)  return 'success';
    if (success === false) return 'danger';
    return 'neutral';
  };

  return (
    <PageLayout>
      <div className="min-h-screen pt-24 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <SectionReveal>
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-[#00b4d8]/30" />
                <span className="text-[10px] tracking-[0.4em] uppercase text-[#00b4d8]/60">Missions</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">Launches</h1>
              <p className="mt-3 text-sm text-white/35 max-w-lg">
                Every mission from the first Falcon 1 to the latest Starship test.
              </p>
            </div>
          </SectionReveal>

          {/* Controls */}
          <SectionReveal delay={0.1}>
            <div className="flex flex-col sm:flex-row gap-4 mb-8 flex-wrap">
              <SearchBar
                value={search}
                onChange={(v) => { setSearch(v); setPage(1); }}
                placeholder="Search missions…"
                className="flex-1 max-w-sm"
              />

              <div className="flex items-center gap-2 flex-wrap">
                {(['all', 'success', 'failed', 'upcoming'] as FilterStatus[]).map((f) => (
                  <button
                    key={f}
                    onClick={() => { setFilter(f); setPage(1); }}
                    className={`px-4 py-2 rounded-full text-xs tracking-wide uppercase transition-all duration-200 ${
                      filter === f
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
                <option value="date_desc">Newest First</option>
                <option value="date_asc">Oldest First</option>
                <option value="flight_number">Flight Number</option>
              </select>
            </div>

            {!loading && (
              <p className="text-xs text-white/25 mb-6">
                {filtered.length} mission{filtered.length !== 1 ? 's' : ''}
              </p>
            )}
          </SectionReveal>

          {/* Grid */}
          {loading && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array.from({ length: 9 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          )}

          {error && <ErrorState message={error} onRetry={refetch} />}

          {!loading && !error && filtered.length === 0 && (
            <div className="text-center py-24 text-white/30 text-sm">No launches found.</div>
          )}

          {!loading && !error && paginated.length > 0 && (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {paginated.map((launch, i) => (
                  <motion.div
                    key={launch.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(i * 0.03, 0.3), duration: 0.5 }}
                  >
                    <Link to={`/launches/${launch.id}`} className="group block h-full">
                      <div className="h-full glass rounded-2xl overflow-hidden border border-white/5 hover:border-white/15 transition-all duration-300 hover:-translate-y-1">
                        {/* Patch / image */}
                        <div className="relative h-40 bg-[#0a0a0f] flex items-center justify-center overflow-hidden">
                          {launch.links.flickr.original[0] ? (
                            <img
                              src={launch.links.flickr.original[0]}
                              alt={launch.name}
                              className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
                              loading="lazy"
                            />
                          ) : launch.links.patch.large ? (
                            <img
                              src={launch.links.patch.large}
                              alt={launch.name}
                              className="w-24 h-24 object-contain opacity-70 group-hover:scale-110 transition-transform duration-500"
                              loading="lazy"
                            />
                          ) : (
                            <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center">
                              <svg className="w-6 h-6 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                              </svg>
                            </div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />
                          <div className="absolute top-3 left-3">
                            <span className="text-[9px] tracking-[0.2em] uppercase text-white/30">
                              #{launch.flight_number}
                            </span>
                          </div>
                          <div className="absolute top-3 right-3">
                            <Badge variant={statusVariant(launch.success, launch.upcoming)}>
                              {getLaunchStatusLabel(launch.success, launch.upcoming)}
                            </Badge>
                          </div>
                        </div>

                        {/* Info */}
                        <div className="p-5 space-y-3">
                          <div>
                            <h3 className="text-sm font-bold text-white group-hover:text-[#00b4d8] transition-colors duration-200 line-clamp-1">
                              {launch.name}
                            </h3>
                            <p className="text-[10px] text-white/30 mt-0.5">{formatDateShort(launch.date_utc)}</p>
                          </div>

                          {launch.details && (
                            <p className="text-xs text-white/35 leading-relaxed line-clamp-2">{launch.details}</p>
                          )}

                          <div className="flex items-center gap-3 flex-wrap pt-1">
                            {launch.cores[0]?.reused && (
                              <span className="text-[9px] tracking-wide uppercase text-[#00b4d8]/50 border border-[#00b4d8]/20 px-2 py-0.5 rounded-full">
                                Reused
                              </span>
                            )}
                            {launch.crew.length > 0 && (
                              <span className="text-[9px] tracking-wide uppercase text-purple-400/50 border border-purple-400/20 px-2 py-0.5 rounded-full">
                                Crewed
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>

              {hasMore && (
                <div className="mt-12 text-center">
                  <button
                    onClick={() => setPage((p) => p + 1)}
                    className="px-8 py-3 border border-white/10 text-white/50 text-sm rounded-full hover:border-white/30 hover:text-white/80 transition-all duration-200"
                  >
                    Load More ({filtered.length - paginated.length} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </PageLayout>
  );
}
