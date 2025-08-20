import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function MatchCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <Skeleton className="aspect-[1/1] w-full" />
      <div className="p-4">
        <Skeleton className="h-6 w-3/4 mb-2" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6 mt-1" />
        <div className="mt-4">
            <Skeleton className="h-5 w-1/3 mb-2" />
            <div className="flex gap-2">
                <Skeleton className="h-6 w-1/4" />
                <Skeleton className="h-6 w-1/4" />
                <Skeleton className="h-6 w-1/4" />
            </div>
        </div>
      </div>
      <CardFooter className="flex justify-between p-4 pt-0">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
      </CardFooter>
    </Card>
  );
}
