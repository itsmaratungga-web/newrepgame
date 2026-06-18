import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { fetchGamesByCategory, fetchCategories } from "@/services/gameService";
import GameGrid from "@/components/GameGrid";
import Breadcrumb from "@/components/Breadcrumb";
import { GameGridSkeleton } from "@/components/LoadingSkeleton";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const categories = await fetchCategories();
  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    return { title: "Category Not Found" };
  }

  return {
    title: `${category.name} Games`,
    description: `Play free ${category.name.toLowerCase()} games online. Browse our collection of ${category.count} browser-based ${category.name.toLowerCase()} games.`,
  };
}

async function CategoryContent({ slug }: { slug: string }) {
  let categories: any[] = [];
  let games: any[] = [];
  try {
    categories = await fetchCategories();
    games = await fetchGamesByCategory(slug);
  } catch {}
  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Categories", href: "/categories" },
          { label: category.name },
        ]}
      />
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          {category.name} Games
        </h1>
        <p className="mt-2 text-gray-600">
          {category.count} {category.count === 1 ? "game" : "games"} available
        </p>
      </div>
      <GameGrid games={games} />
    </>
  );
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Suspense fallback={<GameGridSkeleton count={8} />}>
        <CategoryContent slug={slug} />
      </Suspense>
    </div>
  );
}
