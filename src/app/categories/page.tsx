import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { fetchCategories } from "@/services/gameService";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Game Categories",
  description:
    "Browse free HTML5 games by category. Find action, puzzle, arcade, strategy, and more.",
};

async function CategoriesContent() {
  const categories = await fetchCategories();

  if (categories.length === 0) {
    return (
      <div className="text-center py-16">
        <h3 className="text-lg font-medium text-gray-900">
          No categories available
        </h3>
        <p className="mt-2 text-gray-500">
          Categories will appear once games are loaded.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {categories.map((cat) => (
        <Link
          key={cat.slug}
          href={`/categories/${cat.slug}`}
          className="group p-6 bg-white rounded-xl border border-gray-200 hover:border-primary-200 hover:shadow-md transition-all"
        >
          <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-100 transition-colors">
            <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z" />
            </svg>
          </div>
          <h3 className="font-semibold text-gray-900 group-hover:text-primary-700 transition-colors">
            {cat.name}
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            {cat.count} {cat.count === 1 ? "game" : "games"}
          </p>
        </Link>
      ))}
    </div>
  );
}

export default function CategoriesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: "Categories" }]} />
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Categories</h1>
      <Suspense
        fallback={
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="p-6 bg-white rounded-xl border border-gray-200 animate-pulse"
              >
                <div className="w-12 h-12 bg-gray-200 rounded-lg mb-4" />
                <div className="h-5 w-24 bg-gray-200 rounded" />
                <div className="h-4 w-16 bg-gray-200 rounded mt-2" />
              </div>
            ))}
          </div>
        }
      >
        <CategoriesContent />
      </Suspense>
    </div>
  );
}
