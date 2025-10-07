import { Heart } from "lucide-react";
import { Button } from "./button";

export default function FavoriteButton({
  isFavorite,
  courseId,
}: {
  isFavorite: boolean;
  courseId: number;
}) {
  return (
    <Button
      variant="outline"
      className="text-[#f857a6] hover:text-[#FF416C] rounded-full w-8 h-8"
      data-action="toggle-favorite"
      data-id={courseId}
    >
      <Heart size={16} fill={isFavorite ? "currentColor" : "none"} />
    </Button>
  );
}
