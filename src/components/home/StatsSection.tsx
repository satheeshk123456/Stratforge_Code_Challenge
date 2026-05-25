import { useCallback } from 'react';
import { useFetch } from '../../hooks/useFetch';
import { getCompany } from '../../services/api';
import StatCard from '../ui/StatCard';
import SectionReveal from '../ui/SectionReveal';

export default function StatsSection() {
  const fetcher = useCallback(() => getCompany(), []);
  const { data: company } = useFetch(fetcher);

  const stats = company
    ? [
        { label: 'Employees',    value: company.employees,    suffix: '+' },
        { label: 'Vehicles',     value: company.vehicles },
        { label: 'Launch Sites', value: company.launch_sites },
        { label: 'Founded',      value: company.founded },
      ]
    : [
        { label: 'Employees',    value: 13000, suffix: '+' },
        { label: 'Vehicles',     value: 6 },
        { label: 'Launch Sites', value: 3 },
        { label: 'Founded',      value: 2002 },
      ];

  return (
    <section className="py-24 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <div className="flex items-center gap-3 mb-12">
            <div className="h-px w-8 bg-[#00b4d8]/30" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#00b4d8]/60">By the Numbers</span>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <SectionReveal key={stat.label} delay={i * 0.1}>
              <StatCard label={stat.label} value={stat.value} suffix={stat.suffix} />
            </SectionReveal>
          ))}
        </div>

        {company && (
          <SectionReveal delay={0.4}>
            <div className="mt-6 glass rounded-2xl p-8 border border-white/5">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">About SpaceX</h3>
                  <p className="text-sm text-white/40 leading-relaxed">{company.summary}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'CEO',     value: company.ceo     },
                    { label: 'CTO',     value: company.cto     },
                    { label: 'COO',     value: company.coo     },
                    { label: 'Founder', value: company.founder },
                  ].map((item) => (
                    <div key={item.label} className="space-y-1">
                      <div className="text-[10px] tracking-[0.2em] uppercase text-white/25">{item.label}</div>
                      <div className="text-sm text-white/70 font-medium">{item.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>
        )}
      </div>
    </section>
  );
}
