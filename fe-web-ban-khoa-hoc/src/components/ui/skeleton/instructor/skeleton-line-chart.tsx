import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonLineChart() {
  return (
    <div className="w-full h-[300px] shadow rounded-lg p-4">
      {/* Thanh tiêu đề (legend giả) */}
      <div className="flex justify-end mb-2 gap-2">
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-4 w-12" />
      </div>

      {/* Chart area */}
      <div className="relative h-[250px]">
        {/* Trục Y */}
        <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-3 w-8 mb-2" />
          ))}
        </div>

        {/* Đường line giả */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg width="100%" height="100%">
            <polyline
              points="0,180 60,150 120,200 180,120 240,160 300,100 360,140 420,80 480,120 540,60"
              fill="none"
              stroke="#6dd5ed"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Trục X */}
        <div className="absolute bottom-0 left-10 right-0 flex justify-between">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-3 w-8 mt-2" />
          ))}
        </div>
      </div>
    </div>
  );
}
