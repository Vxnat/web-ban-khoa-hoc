import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonUserCard() {
  return (
    <Card className="shadow-sm md:hidden">
      <CardHeader>
        <CardTitle className="text-lg">
          <Skeleton className="h-5 w-40" />
        </CardTitle>
        <Skeleton className="h-4 w-52 mt-1" />
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div className="flex items-center gap-2">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-24" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-28" />
        </div>
        <div className="flex gap-2 pt-2">
          <Skeleton className="h-8 w-28 rounded-md" />
          <Skeleton className="h-8 w-10 rounded-md" />
        </div>
      </CardContent>
    </Card>
  );
}
