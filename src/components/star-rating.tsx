import { StarIcon } from "lucide-react";
interface StarRatingProps {
  starRating: number;
  ratingCount?: number;
}

export default function StarRating({
  starRating,
  ratingCount,
}: StarRatingProps) {
  return (
    <div className="flex flex-row space-x-2 mt-1">
      <div className="flex flex-row items-center gap-1 ">
        {[...Array(5)].map((_, index) => (
          <StarIcon
            key={index}
            size={20}
            fill={starRating > index ? "#F59E0B" : "#BCBABA"}
            color={starRating > index ? "text-[#F59E0B]" : "text-[#BCBABA] "}
          />
        ))}
      </div>
      {ratingCount && (
        <p className="text-sm leading-0 sm:inline-block text-gray-600">
          {ratingCount} {ratingCount <= 1 ? "rating" : "ratings"}
        </p>
      )}
    </div>
  );
}
