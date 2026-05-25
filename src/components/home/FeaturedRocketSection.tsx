import { useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { getRockets } from '../../services/api';
import { formatCurrency } from '../../utils/format';
import SectionReveal from '../ui/SectionReveal';
import Badge from '../ui/Badge';

export default function FeaturedRocketSection() {
  const fetcher = useCallback(() => getRockets(), []);
  const { data: rockets, loading } = useFetch(fetcher);

  const rocket = rockets?.find((r) => r.name === 'Falcon 9') ?? rockets?.find((r) => r.active) ?? rockets?.[0];

  if (loading || !rocket) return null;

  return (
    <section className="py-24 px-6 border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <div className="flex items-center gap-3 mb-12">
            <div className="h-px w-8 bg-[#00b4d8]/30" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#00b4d8]/60">Featured Rocket</span>
          </div>
        </SectionReveal>

        <div className="relative rounded-3xl overflow-hidden bg-[#0a0a0f] border border-white/5">
          {/* Background image */}
          {rocket.flickr_images[0] && (
            <div className="absolute inset-0">
              <img
                src={rocket.flickr_images[0]}
                alt={rocket.name}
                className="w-full h-full object-cover opacity-20"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
            </div>
          )}

          <div className="relative z-10 p-8 md:p-16 grid md:grid-cols-2 gap-12 items-center">
            <SectionReveal direction="left">
              <div className="space-y-6">
                <div>
                  <Badge variant={rocket.active ? 'success' : 'neutral'} size="md">
                    {rocket.active ? 'Active' : 'Retired'}
                  </Badge>
                  <h2 className="mt-4 text-4xl md:text-6xl font-bold text-white tracking-tight">{rocket.name}</h2>
                  <p className="mt-2 text-sm text-white/30 tracking-wide">{rocket.type}</p>
                </div>

                <p className="text-sm text-white/50 leading-relaxed max-w-md">
                  {rocket.description.slice(0, 200)}…
                </p>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Height',       value: `${rocket.height.meters}m` },
                    { label: 'Mass',         value: `${(rocket.mass.kg / 1000).toFixed(0)}t` },
                    { label: 'Success Rate', value: `${rocket.success_rate_pct}%` },
                    { label: 'Cost / Launch',value: formatCurrency(rocket.cost_per_launch) },
                  ].map((spec) => (
                    <div key={spec.label} className="glass rounded-lg p-3 border border-white/5">
                      <div className="text-[10px] tracking-[0.15em] uppercase text-white/25 mb-1">{spec.label}</div>
                      <div className="text-sm font-semibold text-white/80">{spec.value}</div>
                    </div>
                  ))}
                </div>

                <Link
                  to={`/rockets/${rocket.id}`}
                  className="inline-flex items-center gap-2 px-6 py-3 border border-white/15 text-white/70 text-sm rounded-full hover:border-white/40 hover:text-white transition-all duration-200"
                >
                  Full Specifications →
                </Link>
              </div>
            </SectionReveal>

            <SectionReveal direction="right" delay={0.2}>
              <div className="hidden md:flex justify-center">
                {rocket.flickr_images[1] ? (
                  <img
                    src={rocket.flickr_images[1]}
                    alt={rocket.name}
                    className="max-h-80 object-contain rounded-xl opacity-80"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-48 h-80 bg-white/5 rounded-xl" />
                )}
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
