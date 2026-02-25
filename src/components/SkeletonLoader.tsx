const SkeletonLoader = ({ count = 3 }: { count?: number }) => (
  <div className="space-y-4">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="bg-card rounded-xl border p-5 animate-pulse">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 space-y-2">
            <div className="h-4 skeleton-pulse w-2/3" />
            <div className="h-3 skeleton-pulse w-1/3" />
          </div>
          <div className="flex gap-8 items-center">
            <div className="h-6 skeleton-pulse w-12" />
            <div className="h-1 skeleton-pulse w-16" />
            <div className="h-6 skeleton-pulse w-12" />
          </div>
          <div className="h-8 skeleton-pulse w-16 rounded-lg" />
          <div className="space-y-2">
            <div className="h-6 skeleton-pulse w-16" />
            <div className="h-9 skeleton-pulse w-24 rounded-lg" />
          </div>
        </div>
      </div>
    ))}
  </div>
);

export default SkeletonLoader;
