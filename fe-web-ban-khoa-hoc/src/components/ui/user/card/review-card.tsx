import { Star } from "lucide-react";
import Image from "next/image";
import avatarImg from "@/public/img/user.avif";
import { Rating } from "@/type/rating";

export default function ReviewCard({ review: rating }: { review: Rating }) {
  return (
    <div className="border border-gray-100 shadow rounded-md p-3 flex gap-3 shadow-[#faffb2]">
      <div className="w-10 h-10 relative flex-shrink-0">
        <Image
          src={avatarImg}
          alt="avatar"
          fill
          className="rounded-full object-cover"
        />
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-1 text-yellow-500 mb-1">
          {Array.from({ length: rating.stars }).map((_, i) => (
            <Star key={i} size={14} fill="currentColor" />
          ))}
        </div>
        <p className="text-sm text-gray-800 font-semibold">
          {rating.user.name}
        </p>
        <p className="text-sm text-gray-800">{rating.comment}</p>
        <p className="text-xs text-gray-400 mt-1">{rating.created_at}</p>
      </div>
    </div>
  );
}
