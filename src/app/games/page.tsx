import type { Metadata } from "next";
import { Suspense } from "react";
import { fetchGamesByPage, searchGames } from "@/services/gameService";
import GameGrid from "@/components/GameGrid";
import SearchBar from "@/components/SearchBar";
import Pagination from "@/components/Pagination";
import Breadcrumb from "@/components/Breadcrumb";
import { GameGridSkeleton } from "@/components/LoadingSkeleton";

export const metadata: Metadata = {
  title: "All Games",
  description:
    "Browse our complete collection of free HTML5 games. Find your next favorite game to play instantly.",
};

const GAMES_PER_PAGE = 24;

interface GamesPageProps {
  searchParams: Promise<{
    q?: string;
    page?: string;
  }>;
}

async function GamesContent({
  searchParams,
}: {
  searchParams: Awaited<GamesPageProps["searchParams"]>;
}) {
  const query = searchParams.q || "";
  const currentPage = Math.max(1, Number(searchParams.page) || 1);

  let games: any[] = [];
  try {
    if (query) {
      games = await searchGames(query);
    } else {
      const result = await fetchGamesByPage(currentPage);
      games = result.games;
    }
  } catch {}

  const totalPages = Math.ceil(games.length / GAMES_PER_PAGE);
  const paginatedGames = games.slice(
    (currentPage - 1) * GAMES_PER_PAGE,
    currentPage * GAMES_PER_PAGE
  );

  return (
    <>
      <Breadcrumb items={[{ label: "All Games" }]} />
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">All Games</h1>
          {query && (
            <p className="mt-1 text-gray-600">
              Search results for &ldquo;{query}&rdquo; ({games.length} found)
            </p>
          )}
        </div>
        <div className="w-full sm:w-72">
          <SearchBar />
        </div>
      </div>
      <GameGrid games={paginatedGames} />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        basePath="/games"
      />
    </>
  );
}

export default async function GamesPage(props: GamesPageProps) {
  const searchParams = await props.searchParams;
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Suspense
        fallback={
          <>
            <div className="h-8 w-48 bg-gray-200 rounded animate-pulse mb-8" />
            <GameGridSkeleton count={8} />
          </>
        }
      >
        <GamesContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
