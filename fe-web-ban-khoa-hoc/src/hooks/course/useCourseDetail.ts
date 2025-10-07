import useCart from "@/hooks/cart/useCart";
import useCourseStatus from "@/hooks/course/useCourseStatus";
import { CourseStatus } from "@/type/course";
import useFavoriteCourse from "../favorite-course/useFavoriteCourse";
import { useRouter } from "next/navigation";

export default function useCourseDetail({
  courseId,
  courseStatus,
}: {
  courseId: number;
  courseStatus: CourseStatus;
}) {
  const router = useRouter();
  const { status, setFavorite, addToCart, removeFromCart } = useCourseStatus(
    courseId,
    courseStatus
  );

  const { handleAddToCart, handleRemove } = useCart();

  const { toggleFavorite } = useFavoriteCourse();

  const handleAction = (e: React.MouseEvent<HTMLSpanElement>) => {
    const target = e.target as HTMLElement;
    const btn = target.closest("button") as HTMLButtonElement | null;

    if (!btn) return;

    const id = btn.dataset.id;
    const action = btn.dataset.action;

    if (!id || !action) return;

    switch (action) {
      case "add-cart":
        addToCart();
        const discountId = btn.dataset.discount;
        if (discountId)
          handleAddToCart(
            Number(id),
            {
              onError: () => removeFromCart(),
            },
            Number(discountId)
          );
        else {
          handleAddToCart(Number(id), {
            onError: () => removeFromCart(),
          });
        }
        break;
      case "remove-cart":
        handleRemove(Number(id), {
          onSuccess: () => removeFromCart(),
          onError: () => addToCart(),
        });
        break;
      case "toggle-favorite":
        const isFavorite = status.is_favorite_course;
        setFavorite(!isFavorite);

        toggleFavorite(isFavorite, Number(id), {
          onError: () => setFavorite(isFavorite), // Undo
        });
        break;
      case "study":
        router.push(`/dashboard/user/course/${id}/learn`);
        break;
      default:
        break;
    }
  };

  return { status, handleAction };
}
