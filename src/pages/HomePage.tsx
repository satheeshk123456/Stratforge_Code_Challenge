import PageLayout from '../components/layout/PageLayout';
import HeroSection from '../components/home/HeroSection';
import CountdownSection from '../components/home/CountdownSection';
import LatestLaunchSection from '../components/home/LatestLaunchSection';
import StatsSection from '../components/home/StatsSection';
import FeaturedRocketSection from '../components/home/FeaturedRocketSection';
import TimelinePreviewSection from '../components/home/TimelinePreviewSection';
import ExploreSection from '../components/home/ExploreSection';

export default function HomePage() {
  return (
    <PageLayout>
      <HeroSection />
      <CountdownSection />
      <LatestLaunchSection />
      <StatsSection />
      <FeaturedRocketSection />
      <TimelinePreviewSection />
      <ExploreSection />
    </PageLayout>
  );
}
