import { Card, CardContent } from "@/components/ui/card";
import { Rating } from "@/type/rating";
import { Star } from "lucide-react";

export default function ReviewCard({ rating }: { rating: Rating }) {
  return (
    <Card>
      <CardContent className="p-4 space-y-2">
        <div className="font-medium">{rating.user.name}</div>
        <div className="flex items-center text-yellow-500">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={16}
              fill={i < rating.stars ? "currentColor" : "none"}
              stroke="currentColor"
            />
          ))}
        </div>
        <p className="text-sm text-muted-foreground">{rating.comment}</p>
        <div className="text-xs text-muted-foreground text-right">
          {new Date(rating.created_at).toLocaleDateString("vi-VN")}
        </div>
      </CardContent>
    </Card>
  );
}
