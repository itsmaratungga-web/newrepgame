import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchGameBySlug, fetchRelatedGames } from "@/services/gameService";
import GameCard from "@/components/GameCard";
import Breadcrumb from "@/components/Breadcrumb";
import GameIframe from "@/components/GameIframe";
import InContentAd from "@/components/InContentAd";
import JsonLd from "@/components/JsonLd";

interface GamePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: GamePageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const game = await fetchGameBySlug(slug);
    if (game) {
      return {
        title: game.name,
        description: game.description || `Play ${game.name} for free online.`,
        openGraph: {
          title: `${game.name} - Play Free Online`,
          description: game.description || `Play ${game.name} for free online.`,
          images: game.thumb ? [{ url: game.thumb }] : [],
        },
      };
    }
  } catch {}
  return { title: "Game Not Found" };
}

export default async function GamePage({ params }: GamePageProps) {
  const { slug } = await params;
  let game;
  let relatedGames: any[] = [];
  try {
    game = await fetchGameBySlug(slug);
    if (game) {
      relatedGames = await fetchRelatedGames(slug, game.category, 6);
    }
  } catch {}

  if (!game) {
    notFound();
  }

  const gameJsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: game.name,
    description: game.description || `${game.name} - free online game`,
    image: game.thumb,
    applicationCategory: "Game",
    genre: game.category,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <JsonLd data={gameJsonLd} />

      <Breadcrumb
        items={[
          { label: "Games", href: "/games" },
          { label: game.name },
        ]}
      />

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <GameIframe src={game.url} title={game.name} />

          <InContentAd />

          <div className="mt-6">
            <div className="flex items-center gap-2">
              <Link
                href={`/categories/${game.category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`}
                className="text-xs font-medium text-primary-600 bg-primary-50 px-2 py-1 rounded-full hover:bg-primary-100 transition-colors"
              >
                {game.category}
              </Link>
            </div>
            <h1 className="mt-3 text-3xl font-bold text-gray-900">
              {game.name}
            </h1>
            <p className="mt-4 text-gray-600 leading-relaxed">
              {game.description || "No description available for this game."}
            </p>

            {game.tags && game.tags.length > 0 && (
              <div className="mt-6">
                <h2 className="text-sm font-semibold text-gray-900 mb-2">
                  Tags
                </h2>
                <div className="flex flex-wrap gap-2">
                  {game.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Related Games
            </h2>
            <div className="space-y-4">
              {relatedGames.slice(0, 4).map((related) => (
                <GameCard key={related.id} game={related} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
