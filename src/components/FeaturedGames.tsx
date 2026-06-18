import { fetchGames } from "@/services/gameService";
import GameCard from "./GameCard";

export default async function FeaturedGames() {
  const games = await fetchGames({ number: 8, order: "Hot", page: 1 });
  const featured = games.slice(0, 6);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Featured Games
            </h2>
            <p className="mt-2 text-gray-600">
              Most popular games our players love
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </div>
    </section>
  );
}
