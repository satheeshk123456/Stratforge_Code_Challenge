import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionReveal from '../ui/SectionReveal';

const CATEGORIES = [
  {
    path: '/launches',
    label: 'Launches',
    description: 'Every mission from the first Falcon 1 to the latest Starship test.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.82m5.84-2.56a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.82m2.56-5.84a14.98 14.98 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
      </svg>
    ),
    accent: '#00b4d8',
    count: '200+',
  },
  {
    path: '/rockets',
    label: 'Rockets',
    description: 'The engineering marvels that carry humanity to orbit and beyond.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
      </svg>
    ),
    accent: '#005288',
    count: '4',
  },
  {
    path: '/history',
    label: 'History',
    description: 'The milestones and breakthroughs that shaped the new space age.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    accent: '#6366f1',
    count: '20+',
  },
];

export default function ExploreSection() {
  return (
    <section className="py-24 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#00b4d8]/30" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#00b4d8]/60">Explore</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-12">
            Navigate the Universe
          </h2>
        </SectionReveal>

        <div className="grid md:grid-cols-3 gap-4">
          {CATEGORIES.map((cat, i) => (
            <SectionReveal key={cat.path} delay={i * 0.1}>
              <Link to={cat.path} className="group block">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="relative h-full glass rounded-2xl p-8 border border-white/5 hover:border-white/10 overflow-hidden transition-all duration-300"
                >
                  {/* Glow on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: `radial-gradient(ellipse 60% 50% at 50% 100%, ${cat.accent}15 0%, transparent 70%)`,
                    }}
                  />

                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-colors duration-300"
                    style={{ background: `${cat.accent}15`, color: cat.accent }}
                  >
                    {cat.icon}
                  </div>

                  <div className="text-[10px] tracking-[0.3em] uppercase text-white/20 mb-2">
                    {cat.count} entries
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-white transition-colors">
                    {cat.label}
                  </h3>
                  <p className="text-sm text-white/40 leading-relaxed">{cat.description}</p>

                  <div className="mt-6 flex items-center gap-2 text-xs text-white/25 group-hover:text-white/50 transition-colors">
                    <span>Explore</span>
                    <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </motion.div>
              </Link>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
