import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

const HomePage = lazy(() => import('../pages/HomePage'));
const RocketsPage = lazy(() => import('../pages/RocketsPage'));
const RocketDetailPage = lazy(() => import('../pages/RocketDetailPage'));
const LaunchesPage = lazy(() => import('../pages/LaunchesPage'));
const LaunchDetailPage = lazy(() => import('../pages/LaunchDetailPage'));
const HistoryPage = lazy(() => import('../pages/HistoryPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

function PageLoader() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border border-[#00b4d8]/30 border-t-[#00b4d8] rounded-full animate-spin" />
        <span className="text-[10px] tracking-[0.4em] uppercase text-white/20">Loading</span>
      </div>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/rockets" element={<RocketsPage />} />
        <Route path="/rockets/:id" element={<RocketDetailPage />} />
        <Route path="/launches" element={<LaunchesPage />} />
        <Route path="/launches/:id" element={<LaunchDetailPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
