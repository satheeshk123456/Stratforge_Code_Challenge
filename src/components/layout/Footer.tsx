import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-full border border-[#00b4d8]/40 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-[#00b4d8]" />
            </div>
            <span className="text-xs tracking-[0.2em] uppercase text-white/40">SpaceX Explorer</span>
          </div>

          <nav className="flex items-center gap-8">
            {[
              { label: 'History', path: '/history' },
              { label: 'Launches', path: '/launches' },
              { label: 'Rockets', path: '/rockets' },
            ].map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-xs tracking-[0.15em] uppercase text-white/30 hover:text-white/60 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <p className="text-xs text-white/20 tracking-wide">
            Data via{' '}
            <a
              href="https://github.com/r-spacex/SpaceX-API"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00b4d8]/50 hover:text-[#00b4d8] transition-colors"
            >
              r-SpaceX API
            </a>
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-xs text-white/15">
            Not affiliated with Space Exploration Technologies Corp (SpaceX).
            Built for the Stratforge Code Challenge.
          </p>
        </div>
      </div>
    </footer>
  );
}
