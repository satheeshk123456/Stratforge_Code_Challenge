import { useCallback, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageLayout from '../components/layout/PageLayout';
import { useFetch } from '../hooks/useFetch';
import { getRocketById } from '../services/api';
import { formatCurrency, formatDate, formatNumber } from '../utils/format';
import Badge from '../components/ui/Badge';
import ErrorState from '../components/ui/ErrorState';
import SectionReveal from '../components/ui/SectionReveal';

type Tab = 'overview' | 'specs' | 'engines' | 'gallery';

function SpecRow({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
      <span className="text-xs text-white/40 tracking-wide">{label}</span>
      <span className="text-xs font-medium text-white/70">{value}</span>
    </div>
  );
}

export default function RocketDetailPage() {
  const { id } = useParams<{ id: string }>();
  const fetcher = useCallback(() => getRocketById(id!), [id]);
  const { data: rocket, loading, error, refetch } = useFetch(fetcher);
  const [tab, setTab] = useState<Tab>('overview');
  const [imgIndex, setImgIndex] = useState(0);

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

  if (error || !rocket) {
    return (
      <PageLayout>
        <div className="min-h-screen pt-24">
          <ErrorState message={error ?? 'Rocket not found'} onRetry={refetch} />
        </div>
      </PageLayout>
    );
  }

  const TABS: { key: Tab; label: string }[] = [
    { key: 'overview', label: 'Overview' },
    { key: 'specs',    label: 'Specifications' },
    { key: 'engines',  label: 'Engines' },
    { key: 'gallery',  label: 'Gallery' },
  ];

  return (
    <PageLayout>
      <div className="min-h-screen pt-20">
        {/* Hero */}
        <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
          {rocket.flickr_images[imgIndex] ? (
            <img
              src={rocket.flickr_images[imgIndex]}
              alt={rocket.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-[#0a0a0f]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />

          {/* Back */}
          <div className="absolute top-6 left-6">
            <Link to="/rockets" className="flex items-center gap-2 text-xs text-white/40 hover:text-white/70 transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Rockets
            </Link>
          </div>

          {/* Title overlay */}
          <div className="absolute bottom-8 left-6 right-6 md:left-12">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <Badge variant={rocket.active ? 'success' : 'neutral'} size="md" className="mb-3">
                {rocket.active ? 'Active' : 'Retired'}
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">{rocket.name}</h1>
              <p className="mt-2 text-sm text-white/40">{rocket.type} · {rocket.country}</p>
            </motion.div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-6 py-12">
          {/* Quick stats */}
          <SectionReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              {[
                { label: 'First Flight',  value: formatDate(rocket.first_flight) },
                { label: 'Success Rate',  value: `${rocket.success_rate_pct}%` },
                { label: 'Cost / Launch', value: formatCurrency(rocket.cost_per_launch) },
                { label: 'Stages',        value: rocket.stages },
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
                    <motion.div layoutId="rocket-tab-indicator" className="absolute bottom-0 left-0 right-0 h-px bg-[#00b4d8]" />
                  )}
                </button>
              ))}
            </div>
          </SectionReveal>

          {/* Tab content */}
          <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>

            {tab === 'overview' && (
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-lg font-semibold text-white mb-4">About</h2>
                  <p className="text-sm text-white/50 leading-relaxed">{rocket.description}</p>
                  {rocket.wikipedia && (
                    <a href={rocket.wikipedia} target="_blank" rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-xs text-[#00b4d8]/60 hover:text-[#00b4d8] transition-colors">
                      Wikipedia ↗
                    </a>
                  )}
                </div>

                <div className="space-y-4">
                  <h2 className="text-lg font-semibold text-white">Payload Capacity</h2>
                  {rocket.payload_weights.map((pw) => (
                    <div key={pw.id} className="glass rounded-xl p-4 border border-white/5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-white/60">{pw.name}</span>
                        <span className="text-xs font-semibold text-white">{formatNumber(pw.kg)} kg</span>
                      </div>
                      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#005288] to-[#00b4d8] rounded-full"
                          style={{ width: `${Math.min((pw.kg / 70000) * 100, 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'specs' && (
              <div className="grid md:grid-cols-2 gap-5">
                <div className="glass rounded-2xl p-6 border border-white/5">
                  <h3 className="text-sm font-semibold text-white mb-4">Dimensions</h3>
                  <SpecRow label="Height"   value={`${rocket.height.meters}m / ${rocket.height.feet}ft`} />
                  <SpecRow label="Diameter" value={`${rocket.diameter.meters}m / ${rocket.diameter.feet}ft`} />
                  <SpecRow label="Mass"     value={`${formatNumber(rocket.mass.kg)} kg`} />
                  <SpecRow label="Stages"   value={rocket.stages} />
                  <SpecRow label="Boosters" value={rocket.boosters} />
                </div>

                <div className="glass rounded-2xl p-6 border border-white/5">
                  <h3 className="text-sm font-semibold text-white mb-4">First Stage</h3>
                  <SpecRow label="Engines"    value={rocket.first_stage.engines} />
                  <SpecRow label="Fuel"       value={`${rocket.first_stage.fuel_amount_tons}t`} />
                  <SpecRow label="Burn Time"  value={rocket.first_stage.burn_time_sec ? `${rocket.first_stage.burn_time_sec}s` : '—'} />
                  <SpecRow label="Thrust (SL)"value={`${formatNumber(rocket.first_stage.thrust_sea_level.kN)} kN`} />
                  <SpecRow label="Reusable"   value={rocket.first_stage.reusable ? 'Yes' : 'No'} />
                </div>

                <div className="glass rounded-2xl p-6 border border-white/5">
                  <h3 className="text-sm font-semibold text-white mb-4">Second Stage</h3>
                  <SpecRow label="Engines"   value={rocket.second_stage.engines} />
                  <SpecRow label="Fuel"      value={`${rocket.second_stage.fuel_amount_tons}t`} />
                  <SpecRow label="Burn Time" value={rocket.second_stage.burn_time_sec ? `${rocket.second_stage.burn_time_sec}s` : '—'} />
                  <SpecRow label="Thrust"    value={`${formatNumber(rocket.second_stage.thrust.kN)} kN`} />
                  <SpecRow label="Reusable"  value={rocket.second_stage.reusable ? 'Yes' : 'No'} />
                </div>

                <div className="glass rounded-2xl p-6 border border-white/5">
                  <h3 className="text-sm font-semibold text-white mb-4">Landing Legs</h3>
                  <SpecRow label="Count"    value={rocket.landing_legs.number} />
                  <SpecRow label="Material" value={rocket.landing_legs.material ?? '—'} />
                </div>
              </div>
            )}

            {tab === 'engines' && (
              <div className="grid md:grid-cols-2 gap-5">
                <div className="glass rounded-2xl p-6 border border-white/5">
                  <h3 className="text-sm font-semibold text-white mb-4">Engine Configuration</h3>
                  <SpecRow label="Type"           value={`${rocket.engines.type} ${rocket.engines.version}`} />
                  <SpecRow label="Count"          value={rocket.engines.number} />
                  <SpecRow label="Layout"         value={rocket.engines.layout ?? '—'} />
                  <SpecRow label="Max Engine Loss"value={rocket.engines.engine_loss_max ?? '—'} />
                  <SpecRow label="Thrust/Weight"  value={rocket.engines.thrust_to_weight} />
                </div>

                <div className="glass rounded-2xl p-6 border border-white/5">
                  <h3 className="text-sm font-semibold text-white mb-4">Performance</h3>
                  <SpecRow label="ISP (Sea Level)" value={`${rocket.engines.isp.sea_level}s`} />
                  <SpecRow label="ISP (Vacuum)"    value={`${rocket.engines.isp.vacuum}s`} />
                  <SpecRow label="Thrust (SL)"     value={`${formatNumber(rocket.engines.thrust_sea_level.kN)} kN`} />
                  <SpecRow label="Thrust (Vacuum)" value={`${formatNumber(rocket.engines.thrust_vacuum.kN)} kN`} />
                </div>

                <div className="glass rounded-2xl p-6 border border-white/5 md:col-span-2">
                  <h3 className="text-sm font-semibold text-white mb-4">Propellants</h3>
                  <div className="flex flex-wrap gap-3">
                    {[rocket.engines.propellant_1, rocket.engines.propellant_2].map((p) => (
                      <div key={p} className="px-4 py-2 bg-[#00b4d8]/10 border border-[#00b4d8]/20 rounded-full text-xs text-[#00b4d8]">
                        {p}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tab === 'gallery' && (
              <div>
                {rocket.flickr_images.length > 0 ? (
                  <>
                    <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 bg-[#0a0a0f]">
                      <img
                        src={rocket.flickr_images[imgIndex]}
                        alt={`${rocket.name} ${imgIndex + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                      {rocket.flickr_images.map((img, i) => (
                        <button
                          key={i}
                          onClick={() => setImgIndex(i)}
                          className={`flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                            i === imgIndex ? 'border-[#00b4d8]' : 'border-transparent opacity-50 hover:opacity-80'
                          }`}
                        >
                          <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="text-center py-16 text-white/25 text-sm">No images available.</div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </PageLayout>
  );
}
