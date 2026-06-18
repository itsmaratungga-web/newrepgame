export function GameCardSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden animate-pulse">
      <div className="aspect-[16/9] bg-gray-200" />
      <div className="p-4">
        <div className="h-4 w-20 bg-gray-200 rounded-full" />
        <div className="h-5 w-3/4 bg-gray-200 rounded mt-3" />
        <div className="h-4 w-full bg-gray-200 rounded mt-2" />
        <div className="h-4 w-2/3 bg-gray-200 rounded mt-1" />
        <div className="h-4 w-16 bg-gray-200 rounded mt-3" />
      </div>
    </div>
  );
}

export function GameGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <GameCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="h-8 w-48 bg-gray-200 rounded" />
      <div className="h-4 w-96 bg-gray-200 rounded" />
      <GameGridSkeleton count={6} />
    </div>
  );
}
