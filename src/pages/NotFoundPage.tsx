import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageLayout from '../components/layout/PageLayout';

export default function NotFoundPage() {
  return (
    <PageLayout>
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://live.staticflickr.com/65535/49185149122_37f5c52e43_k.jpg"
            alt=""
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-black/80" />
        </div>

        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          >
            <div className="text-[160px] md:text-[220px] font-black text-white/4 leading-none select-none tracking-tight">
              404
            </div>
            <div className="-mt-12 mb-8">
              <h1 className="text-3xl font-black text-white tracking-tight">Lost in Space</h1>
              <p className="mt-3 text-sm text-white/30">This page drifted beyond the observable universe.</p>
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-3 px-8 py-4 border border-white/15 text-white/50 text-xs tracking-[0.2em] uppercase hover:border-white/40 hover:text-white transition-all duration-300"
            >
              ← Return to Earth
            </Link>
          </motion.div>
        </div>
      </div>
    </PageLayout>
  );
}
