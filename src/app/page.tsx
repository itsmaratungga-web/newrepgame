import { Suspense } from "react";
import HeroSection from "@/components/HeroSection";
import FeaturedGames from "@/components/FeaturedGames";
import LatestGames from "@/components/LatestGames";
import CategorySection from "@/components/CategorySection";
import BenefitsSection from "@/components/BenefitsSection";
import HeaderAd from "@/components/HeaderAd";
import { GameGridSkeleton } from "@/components/LoadingSkeleton";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <HeaderAd />
      </div>
      <Suspense fallback={<GameGridSkeleton count={6} />}>
        <FeaturedGames />
      </Suspense>
      <Suspense fallback={<GameGridSkeleton count={6} />}>
        <LatestGames />
      </Suspense>
      <Suspense fallback={<GameGridSkeleton count={8} />}>
        <CategorySection />
      </Suspense>
      <BenefitsSection />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-gray max-w-3xl mx-auto">
            <h2>Welcome to GamePortal - Your Destination for Free HTML5 Games</h2>
            <p>
              GamePortal is the ultimate platform for free browser-based gaming.
              We curate the best HTML5 games from across the web, bringing you
              hundreds of titles you can play instantly without any downloads,
              installations, or sign-ups.
            </p>
            <h3>What Are HTML5 Games?</h3>
            <p>
              HTML5 games are browser-based video games built using modern web
              technologies including HTML5, CSS3, and JavaScript. Unlike
              traditional games that require installation, HTML5 games run
              directly in your web browser, making them instantly accessible on
              any device - whether you're on a desktop computer, tablet, or
              smartphone.
            </p>
            <h3>Why Choose GamePortal?</h3>
            <ul>
              <li>
                <strong>Curated Collection:</strong> We hand-pick quality games
                to ensure the best gaming experience.
              </li>
              <li>
                <strong>Instant Play:</strong> Click and play immediately - no
                waiting for downloads or installations.
              </li>
              <li>
                <strong>Completely Free:</strong> All games on our platform are
                free to play with no hidden fees.
              </li>
              <li>
                <strong>Mobile Optimized:</strong> Our games work great on
                phones, tablets, and desktops.
              </li>
            </ul>
            <h3>Browse by Category</h3>
            <p>
              Finding your next favorite game is easy with our category system.
              Browse action games, puzzle games, arcade classics, strategy
              titles, sports games, and many more. Each category is packed with
              exciting titles waiting to be discovered.
            </p>
            <h3>Start Playing Today</h3>
            <p>
              Ready to play? Browse our collection of hundreds of free HTML5
              games and start playing instantly. No account creation needed, no
              downloads required - just pure gaming fun at your fingertips.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
