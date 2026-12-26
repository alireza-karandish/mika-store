
"use client";

import { useState } from "react";

interface ProductRatingProps {
  rating?: number;
  reviewCount?: number;
}

export default function ProductRating({
  rating = 4.8,
  reviewCount = 124,
}: ProductRatingProps) {
  const [selectedRating, setSelectedRating] = useState(0);

  return (
    <div className="flex items-center gap-2 text-sm">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setSelectedRating(star)}
            aria-label={`امتیاز ${star} از ۵`}
            className={`text-xl transition-colors ${
              star <= (selectedRating || Math.round(rating))
                ? "text-amber-400"
                : "text-gray-300"
            }`}
          >
            ★
          </button>
        ))}
      </div>

      <span className="font-semibold text-gray-800">
        {rating.toFixed(1)}
      </span>

      <span className="text-gray-500">
        ({reviewCount} نظر)
      </span>
    </div>
  );
}
