import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about GamePortal - your destination for free browser-based HTML5 games. Our mission, vision, and commitment to accessible gaming.",
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: "About" }]} />
      <h1 className="text-3xl font-bold text-gray-900 mb-8">About GamePortal</h1>

      <div className="prose prose-gray max-w-none">
        <p className="lead text-xl text-gray-600">
          GamePortal is a premier online gaming platform dedicated to providing
          free, instant-access HTML5 games to players worldwide.
        </p>

        <h2>Our Mission</h2>
        <p>
          We believe that great gaming should be accessible to everyone, anywhere,
          on any device. Our mission is to curate and deliver the best browser-based
          gaming experience without barriers - no downloads, no installations, and
          no cost.
        </p>

        <h2>What is Browser Gaming?</h2>
        <p>
          Browser gaming has evolved dramatically with the advancement of HTML5
          technology. Modern web browsers are capable of running sophisticated
          games that rival traditional desktop applications. HTML5 games leverage
          the power of your browser to deliver smooth, engaging gameplay without
          requiring any additional software installation.
        </p>

        <h2>Instant Play Technology</h2>
        <p>
          Every game on GamePortal uses HTML5 technology, which means they run
          natively in your web browser. When you click &ldquo;Play,&rdquo; the game loads
          immediately - there is no waiting for large downloads, no plugin
          installations, and no complex setup processes. This instant-play
          approach makes gaming more accessible than ever before.
        </p>

        <h2>Accessibility First</h2>
        <p>
          We are committed to making gaming accessible to everyone. Our platform
          is designed with a mobile-first approach, ensuring that games work
          seamlessly on smartphones, tablets, and desktop computers. We believe
          that the best gaming experience is one that fits into your life,
          wherever you are.
        </p>

        <h2>Our Platform</h2>
        <p>
          GamePortal aggregates high-quality HTML5 games from trusted developers
          and publishers. We carefully curate our collection to ensure every game
          meets our standards for quality, performance, and fun. Our platform
          features hundreds of games across numerous categories, from action and
          adventure to puzzle, strategy, sports, and more.
        </p>

        <h2>Looking Forward</h2>
        <p>
          We are continuously improving GamePortal to serve our growing community
          of players. Our roadmap includes expanding our game library, enhancing
          user experience, and introducing new features that make discovering
          and playing games even more enjoyable. We are committed to remaining
          free and accessible while providing a professional, trustworthy gaming
          platform.
        </p>
      </div>
    </div>
  );
}
