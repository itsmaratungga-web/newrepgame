import { getPosts } from "@/lib/admin/storage";
import { getAdsConfig } from "@/lib/admin/storage";
import Link from "next/link";

export default async function AdminDashboard() {
  const [posts, ads] = await Promise.all([getPosts(), getAdsConfig()]);
  const publishedCount = posts.filter((p) => p.published).length;
  const placements = ads.placements || {};
  const activePlacements = Object.values(placements).filter((p: any) => p.enabled).length;

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-gray-500 mt-1">Overview of your site</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
            </div>
            <Link href="/admin/blog" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              View all &rarr;
            </Link>
          </div>
          <p className="text-3xl font-bold text-gray-900">{posts.length}</p>
          <p className="text-sm text-gray-500 mt-1">Total Blog Posts</p>
          <div className="mt-4 flex gap-4 text-sm">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              {publishedCount} Published
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-yellow-500" />
              {posts.length - publishedCount} Drafts
            </span>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
              </svg>
            </div>
            <Link href="/admin/ads" className="text-sm text-green-600 hover:text-green-700 font-medium">
              Manage &rarr;
            </Link>
          </div>
          <p className="text-3xl font-bold text-gray-900">{activePlacements}</p>
          <p className="text-sm text-gray-500 mt-1">Active Ad Placements</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {placements.belowHeader?.enabled && <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full">Below Header</span>}
            {placements.beforeContent?.enabled && <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">Before Content</span>}
            {placements.afterParagraph?.enabled && <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">After Paragraph</span>}
            {placements.sidebar?.enabled && <span className="text-xs bg-teal-100 text-teal-700 px-2 py-0.5 rounded-full">Sidebar</span>}
            {placements.beforeFooter?.enabled && <span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full">Before Footer</span>}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900">Quick Actions</p>
          <p className="text-sm text-gray-500 mt-1">Common tasks</p>
          <div className="mt-4 space-y-2">
            <Link href="/admin/blog/new" className="block w-full text-center bg-primary-600 text-white text-sm font-medium px-4 py-2.5 rounded-xl hover:bg-primary-700 transition-colors">
              + New Blog Post
            </Link>
            <Link href="/admin/ads" className="block w-full text-center bg-gray-100 text-gray-700 text-sm font-medium px-4 py-2.5 rounded-xl hover:bg-gray-200 transition-colors">
              Configure Ads
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
