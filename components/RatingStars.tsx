"use client";
import { Star } from "lucide-react";

type Props = {
  value: number; // 0..5
  onChange?: (v: number) => void;
  size?: number;
  readOnly?: boolean;
  ariaLabel?: string;
};

export default function RatingStars({ value, onChange, size=18, readOnly, ariaLabel }: Props) {
  const stars = [1,2,3,4,5];
  return (
    <div role="group" aria-label={ariaLabel || "Rating"} className="inline-flex items-center gap-1">
      {stars.map(s => (
        <button
          key={s}
          type="button"
          aria-label={`Rate ${s} star`}
          onClick={() => !readOnly && onChange && onChange(s)}
          className="p-0.5 rounded-md focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
        >
          <Star
            width={size}
            height={size}
            className="transition"
            fill={s <= Math.round(value) ? "#FFB23E" : "transparent"}
            color={s <= Math.round(value) ? "#FFB23E" : "#8F97B3"}
          />
        </button>
      ))}
    </div>
  );
}
