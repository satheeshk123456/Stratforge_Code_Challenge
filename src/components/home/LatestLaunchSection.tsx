import { useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { getLatestLaunch } from '../../services/api';
import { formatDate } from '../../utils/format';
import Badge from '../ui/Badge';
import SectionReveal from '../ui/SectionReveal';

export default function LatestLaunchSection() {
  const fetcher = useCallback(() => getLatestLaunch(), []);
  const { data: launch, loading } = useFetch(fetcher);

  if (loading || !launch) return null;

  const image =
    launch.links.flickr.original[0] ||
    launch.links.patch.large ||
    null;

  return (
    <section className="py-24 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <div className="flex items-center gap-3 mb-12">
            <div className="h-px w-8 bg-[#00b4d8]/30" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#00b4d8]/60">Latest Mission</span>
          </div>
        </SectionReveal>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Image */}
          <SectionReveal direction="left">
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-[#111827] group">
              {image ? (
                <img
                  src={image}
                  alt={launch.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#0a0a0f]">
                  <div className="w-16 h-16 rounded-full border border-white/10" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4">
                <Badge variant={launch.success ? 'success' : 'danger'} size="md">
                  {launch.success ? '✓ Success' : '✗ Failed'}
                </Badge>
              </div>
            </div>
          </SectionReveal>

          {/* Info */}
          <SectionReveal direction="right" delay={0.1}>
            <div className="space-y-6">
              <div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-white/30 mb-2">
                  Flight #{launch.flight_number}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{launch.name}</h2>
                <p className="mt-2 text-sm text-white/40">{formatDate(launch.date_utc)}</p>
              </div>

              {launch.details && (
                <p className="text-sm text-white/50 leading-relaxed line-clamp-4">{launch.details}</p>
              )}

              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Cores',    value: launch.cores.length },
                  { label: 'Payloads', value: launch.payloads.length },
                  { label: 'Crew',     value: launch.crew.length || '—' },
                  { label: 'Landing',  value: launch.cores[0]?.landing_success ? 'Success' : launch.cores[0]?.landing_attempt ? 'Attempted' : '—' },
                ].map((item) => (
                  <div key={item.label} className="glass rounded-lg p-3 border border-white/5">
                    <div className="text-[10px] tracking-[0.15em] uppercase text-white/25 mb-1">{item.label}</div>
                    <div className="text-sm font-semibold text-white/80">{item.value}</div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-4">
                <Link
                  to={`/launches/${launch.id}`}
                  className="px-6 py-3 bg-white/5 border border-white/10 text-white/70 text-sm rounded-full hover:bg-white/10 hover:text-white transition-all duration-200"
                >
                  Full Mission Report →
                </Link>
                {launch.links.webcast && (
                  <a
                    href={launch.links.webcast}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#00b4d8]/60 hover:text-[#00b4d8] transition-colors"
                  >
                    Watch ↗
                  </a>
                )}
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
