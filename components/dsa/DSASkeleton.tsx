export default function DSASkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Search Bar Skeleton */}
      <div className="w-full flex justify-center mb-8">
        <div className="w-full max-w-2xl h-14 bg-dark-100/40 rounded-2xl border border-gray-700/40" />
      </div>

      {/* Category Filter Skeleton */}
      <div className="mb-6 space-y-3">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-md bg-dark-100/50" />
          <div className="h-4 w-24 bg-dark-100/50 rounded" />
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="h-10 w-28 bg-dark-100/50 rounded-xl border border-gray-700/40" />
          <div className="h-10 w-24 bg-dark-100/40 rounded-xl border border-gray-700/40" />
          <div className="h-10 w-32 bg-dark-100/40 rounded-xl border border-gray-700/40" />
          <div className="h-10 w-28 bg-dark-100/40 rounded-xl border border-gray-700/40" />
          <div className="h-10 w-20 bg-dark-100/40 rounded-xl border border-gray-700/40" />
        </div>
      </div>

      {/* Difficulty Filter Skeleton */}
      <div className="mb-8 space-y-3">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-md bg-dark-100/50" />
          <div className="h-4 w-20 bg-dark-100/50 rounded" />
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="h-10 w-28 bg-dark-100/50 rounded-xl border border-gray-700/40" />
          <div className="h-10 w-20 bg-dark-100/40 rounded-xl border border-gray-700/40" />
          <div className="h-10 w-24 bg-dark-100/40 rounded-xl border border-gray-700/40" />
          <div className="h-10 w-20 bg-dark-100/40 rounded-xl border border-gray-700/40" />
        </div>
      </div>

      {/* Problem Count Skeleton */}
      <div className="mb-4">
        <div className="h-4 w-36 bg-dark-100/40 rounded" />
      </div>

      {/* Problem Cards Grid Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-gray-700/40 bg-gradient-to-br from-dark-100/40 via-dark-100/20 to-transparent p-6 flex flex-col justify-between h-[210px]"
          >
            <div>
              {/* Header: Category & Difficulty */}
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-dark-100/60" />
                    <div className="h-3 w-16 bg-dark-100/60 rounded" />
                  </div>
                  <div className="h-6 w-3/4 bg-dark-100/60 rounded" />
                </div>
                <div className="h-6 w-16 bg-dark-100/50 rounded-lg" />
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                <div className="h-6 w-16 bg-dark-100/50 rounded-lg" />
                <div className="h-6 w-20 bg-dark-100/50 rounded-lg" />
                <div className="h-6 w-14 bg-dark-100/50 rounded-lg" />
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-700/30 mt-4">
              <div className="h-4 w-20 bg-dark-100/40 rounded" />
              <div className="h-4 w-24 bg-dark-100/40 rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

