import { useCallback, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageLayout from '../components/layout/PageLayout';
import { useFetch } from '../hooks/useFetch';
import { getLaunchById, getLaunchpadById } from '../services/api';
import { formatDate, formatDateShort } from '../utils/format';
import Badge from '../components/ui/Badge';
import ErrorState from '../components/ui/ErrorState';
import SectionReveal from '../components/ui/SectionReveal';

type Tab = 'overview' | 'timeline' | 'media';

export default function LaunchDetailPage() {
  const { id } = useParams<{ id: string }>();
  const fetcher = useCallback(() => getLaunchById(id!), [id]);
  const { data: launch, loading, error, refetch } = useFetch(fetcher);
  const [tab, setTab] = useState<Tab>('overview');

  const launchpadFetcher = useCallback(
    () => (launch?.launchpad ? getLaunchpadById(launch.launchpad) : Promise.resolve(null)),
    [launch?.launchpad]
  );
  const { data: launchpad } = useFetch(launchpadFetcher);

  if (loading) {
    return (
      <PageLayout>
        <div className="min-h-screen pt-24 flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-8 h-8 border border-[#00b4d8]/30 border-t-[#00b4d8] rounded-full animate-spin" />
            <span className="text-xs text-white/30 tracking-widest uppercase">Loading</span>
          </div>
        </div>
      </PageLayout>
    );
  }

  if (error || !launch) {
    return (
      <PageLayout>
        <div className="min-h-screen pt-24">
          <ErrorState message={error ?? 'Launch not found'} onRetry={refetch} />
        </div>
      </PageLayout>
    );
  }

  const heroImage = launch.links.flickr.original[0] ?? null;
  const statusVariant = launch.upcoming ? 'warning' : launch.success ? 'success' : 'danger';
  const statusLabel  = launch.upcoming ? 'Upcoming' : launch.success ? 'Success' : 'Failed';

  const TABS: { key: Tab; label: string }[] = [
    { key: 'overview',  label: 'Overview' },
    { key: 'timeline',  label: 'Mission Data' },
    { key: 'media',     label: 'Media' },
  ];

  return (
    <PageLayout>
      <div className="min-h-screen pt-20">
        {/* Hero */}
        <div className="relative h-[45vh] md:h-[55vh] overflow-hidden">
          {heroImage ? (
            <img src={heroImage} alt={launch.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-[#0a0a0f] flex items-center justify-center">
              {launch.links.patch.large && (
                <img src={launch.links.patch.large} alt={launch.name} className="w-40 h-40 object-contain opacity-40 float" />
              )}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />

          <div className="absolute top-6 left-6">
            <Link to="/launches" className="flex items-center gap-2 text-xs text-white/40 hover:text-white/70 transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Launches
            </Link>
          </div>

          <div className="absolute bottom-8 left-6 right-6 md:left-12">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="flex items-center gap-3 mb-3">
                <Badge variant={statusVariant} size="md">{statusLabel}</Badge>
                {launch.links.patch.small && (
                  <img src={launch.links.patch.small} alt="" className="w-10 h-10 object-contain" />
                )}
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight">{launch.name}</h1>
              <p className="mt-2 text-sm text-white/40">
                Flight #{launch.flight_number} · {formatDate(launch.date_utc)}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-6 py-12">
          {/* Quick stats */}
          <SectionReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              {[
                { label: 'Cores',    value: launch.cores.length },
                { label: 'Payloads', value: launch.payloads.length },
                { label: 'Crew',     value: launch.crew.length || '—' },
                { label: 'Landing',  value: launch.cores[0]?.landing_success ? 'Success' : launch.cores[0]?.landing_attempt ? 'Attempted' : '—' },
              ].map((s) => (
                <div key={s.label} className="glass rounded-xl p-4 border border-white/5">
                  <div className="text-[10px] tracking-[0.2em] uppercase text-white/25 mb-1">{s.label}</div>
                  <div className="text-lg font-bold text-white">{s.value}</div>
                </div>
              ))}
            </div>
          </SectionReveal>

          {/* Tabs */}
          <SectionReveal delay={0.1}>
            <div className="flex gap-1 mb-8 border-b border-white/5 overflow-x-auto no-scrollbar">
              {TABS.map((t) => (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  className={`relative px-5 py-3 text-xs tracking-[0.15em] uppercase font-medium transition-colors duration-200 whitespace-nowrap ${
                    tab === t.key ? 'text-white' : 'text-white/30 hover:text-white/60'
                  }`}
                >
                  {t.label}
                  {tab === t.key && (
                    <motion.div layoutId="launch-tab-indicator" className="absolute bottom-0 left-0 right-0 h-px bg-[#00b4d8]" />
                  )}
                </button>
              ))}
            </div>
          </SectionReveal>

          <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>

            {tab === 'overview' && (
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-lg font-semibold text-white mb-4">Mission Details</h2>
                  {launch.details ? (
                    <p className="text-sm text-white/50 leading-relaxed">{launch.details}</p>
                  ) : (
                    <p className="text-sm text-white/25 italic">No details available.</p>
                  )}

                  {launch.failures.length > 0 && (
                    <div className="mt-6">
                      <h3 className="text-sm font-semibold text-red-400 mb-3">Failure Report</h3>
                      {launch.failures.map((f, i) => (
                        <div key={i} className="glass rounded-xl p-4 border border-red-500/10 mb-3">
                          <div className="text-xs text-white/60 mb-1">T+{f.time}s{f.altitude ? ` · ${f.altitude}km` : ''}</div>
                          <div className="text-sm text-red-300/80">{f.reason}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap gap-3">
                    {launch.links.webcast && (
                      <a href={launch.links.webcast} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-[#00b4d8]/10 border border-[#00b4d8]/20 text-[#00b4d8] text-xs rounded-full hover:bg-[#00b4d8]/20 transition-all">
                        ▶ Webcast
                      </a>
                    )}
                    {launch.links.wikipedia && (
                      <a href={launch.links.wikipedia} target="_blank" rel="noopener noreferrer"
                        className="px-4 py-2 border border-white/10 text-white/40 text-xs rounded-full hover:border-white/30 hover:text-white/70 transition-all">
                        Wikipedia ↗
                      </a>
                    )}
                    {launch.links.article && (
                      <a href={launch.links.article} target="_blank" rel="noopener noreferrer"
                        className="px-4 py-2 border border-white/10 text-white/40 text-xs rounded-full hover:border-white/30 hover:text-white/70 transition-all">
                        Article ↗
                      </a>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  {launchpad && (
                    <div className="glass rounded-2xl p-5 border border-white/5">
                      <h3 className="text-xs tracking-[0.2em] uppercase text-white/30 mb-3">Launch Site</h3>
                      <div className="text-sm font-semibold text-white mb-1">{launchpad.full_name}</div>
                      <div className="text-xs text-white/40">{launchpad.locality}, {launchpad.region}</div>
                      <div className="mt-3 flex items-center gap-4 text-xs text-white/30">
                        <span>{launchpad.launch_attempts} attempts</span>
                        <span>·</span>
                        <span>{launchpad.launch_successes} successes</span>
                      </div>
                    </div>
                  )}

                  {launch.cores.map((core, i) => (
                    <div key={i} className="glass rounded-2xl p-5 border border-white/5">
                      <h3 className="text-xs tracking-[0.2em] uppercase text-white/30 mb-3">Core {i + 1}</h3>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { label: 'Flight',       value: core.flight ?? '—' },
                          { label: 'Reused',       value: core.reused ? 'Yes' : 'No' },
                          { label: 'Grid Fins',    value: core.gridfins ? 'Yes' : 'No' },
                          { label: 'Legs',         value: core.legs ? 'Yes' : 'No' },
                          { label: 'Landing Type', value: core.landing_type ?? '—' },
                          { label: 'Landing',      value: core.landing_success === true ? 'Success' : core.landing_success === false ? 'Failed' : '—' },
                        ].map((item) => (
                          <div key={item.label}>
                            <div className="text-[9px] tracking-wide uppercase text-white/20">{item.label}</div>
                            <div className="text-xs text-white/60 mt-0.5">{item.value}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'timeline' && (
              <div className="grid md:grid-cols-2 gap-5">
                <div className="glass rounded-2xl p-6 border border-white/5">
                  <h3 className="text-sm font-semibold text-white mb-4">Key Dates</h3>
                  {[
                    { label: 'Launch Date',    value: formatDate(launch.date_utc) },
                    { label: 'Static Fire',    value: launch.static_fire_date_utc ? formatDateShort(launch.static_fire_date_utc) : '—' },
                    { label: 'Date Precision', value: launch.date_precision },
                    { label: 'Launch Window', value: launch.window != null ? `${launch.window}s` : '—' },
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between py-3 border-b border-white/5 last:border-0 text-xs">
                      <span className="text-white/35">{item.label}</span>
                      <span className="text-white/65">{item.value}</span>
                    </div>
                  ))}
                </div>

                <div className="glass rounded-2xl p-6 border border-white/5">
                  <h3 className="text-sm font-semibold text-white mb-4">Mission Flags</h3>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: 'Upcoming',        active: launch.upcoming },
                      { label: 'NET',             active: launch.net },
                      { label: 'TBD',             active: launch.tdb },
                      { label: 'Crewed',          active: launch.crew.length > 0 },
                      { label: 'Reused Core',     active: launch.cores.some((c) => c.reused) },
                      { label: 'Landing Attempt', active: launch.cores.some((c) => c.landing_attempt) },
                    ].map((flag) => (
                      <div key={flag.label}
                        className={`px-3 py-1.5 rounded-full text-[9px] tracking-widest uppercase border ${
                          flag.active
                            ? 'bg-[#00b4d8]/10 border-[#00b4d8]/20 text-[#00b4d8]'
                            : 'bg-white/3 border-white/8 text-white/25'
                        }`}>
                        {flag.label}
                      </div>
                    ))}
                  </div>
                </div>

                {Object.values(launch.links.reddit).some(Boolean) && (
                  <div className="glass rounded-2xl p-6 border border-white/5 md:col-span-2">
                    <h3 className="text-sm font-semibold text-white mb-4">Community Threads</h3>
                    <div className="flex flex-wrap gap-3">
                      {Object.entries(launch.links.reddit)
                        .filter(([, v]) => v)
                        .map(([key, url]) => (
                          <a key={key} href={url!} target="_blank" rel="noopener noreferrer"
                            className="px-4 py-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs rounded-full hover:bg-orange-500/20 transition-all capitalize">
                            r/{key}
                          </a>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {tab === 'media' && (
              <div className="space-y-8">
                {launch.links.youtube_id && (
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-4">Webcast</h3>
                    <div className="relative aspect-video rounded-2xl overflow-hidden bg-[#0a0a0f]">
                      <iframe
                        src={`https://www.youtube.com/embed/${launch.links.youtube_id}`}
                        title={launch.name}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                      />
                    </div>
                  </div>
                )}

                {launch.links.flickr.original.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-4">Mission Photos</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {launch.links.flickr.original.map((img, i) => (
                        <a key={i} href={img} target="_blank" rel="noopener noreferrer" className="group">
                          <div className="aspect-video rounded-xl overflow-hidden bg-[#0a0a0f]">
                            <img
                              src={img}
                              alt={`${launch.name} photo ${i + 1}`}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                              loading="lazy"
                            />
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {!launch.links.youtube_id && launch.links.flickr.original.length === 0 && (
                  <div className="text-center py-16 text-white/25 text-sm">No media available.</div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </PageLayout>
  );
}
