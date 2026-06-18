import { fetchGames } from "@/services/gameService";
import GameCard from "./GameCard";

export default async function LatestGames() {
  const games = await fetchGames({ number: 6, order: "New", page: 1 });

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Latest Games</h2>
            <p className="mt-2 text-gray-600">
              Newly added games to our collection
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </div>
    </section>
  );
}
