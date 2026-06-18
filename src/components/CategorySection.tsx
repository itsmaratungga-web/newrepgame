import Link from "next/link";
import { fetchCategories } from "@/services/gameService";

export default async function CategorySection() {
  const categories = await fetchCategories();
  const topCategories = categories.slice(0, 8);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Popular Categories
            </h2>
            <p className="mt-2 text-gray-600">
              Browse games by category
            </p>
          </div>
          <Link
            href="/categories"
            className="text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
          >
            View All Categories &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {topCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="group p-4 bg-gray-50 rounded-xl hover:bg-primary-50 hover:border-primary-200 border border-gray-200 transition-all"
            >
              <h3 className="font-semibold text-gray-900 group-hover:text-primary-700 transition-colors">
                {cat.name}
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                {cat.count} {cat.count === 1 ? "game" : "games"}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
