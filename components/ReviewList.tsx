"use client";
import * as React from "react";
import RatingStars from "@/components/RatingStars";

type Review = {
  rating: number;
  text: string;
  createdAt: number;
};

type Props = {
  projectId: string;
};

const storageKey = (id: string) => `day-reviews:${id}`;

export default function ReviewList({ projectId }: Props) {
  const [reviews, setReviews] = React.useState<Review[]>([]);
  const [rating, setRating] = React.useState(5);
  const [text, setText] = React.useState("");

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey(projectId));
      if (raw) setReviews(JSON.parse(raw));
    } catch {}
  }, [projectId]);

  const save = (next: Review[]) => {
    setReviews(next);
    try { localStorage.setItem(storageKey(projectId), JSON.stringify(next)); } catch {}
  };

  const submit = () => {
    if (!text.trim()) return;
    const next = [{ rating, text, createdAt: Date.now() }, ...reviews];
    save(next);
    setText("");
    setRating(5);
  };

  const average = reviews.length ? reviews.reduce((a, b) => a + b.rating, 0) / reviews.length : 0;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-white/10 p-4 bg-[var(--surface-2)]">
        <h4 className="font-semibold mb-2">ให้คะแนน & คอมเมนต์</h4>
        <div className="flex items-center gap-3">
          <RatingStars value={rating} onChange={setRating} ariaLabel="Set your rating" />
          <span className="small">{rating}/5</span>
        </div>
        <div className="mt-3">
          <textarea
            aria-label="comment text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="พิมพ์คอมเมนต์ของคุณ..."
            className="w-full rounded-xl bg-[var(--surface-3)] p-3 border border-white/10"
          />
        </div>
        <button onClick={submit} className="mt-3 px-4 py-2 rounded-xl btn-primary-bg text-white">ส่งคอมเมนต์</button>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="small">Average</span>
          <RatingStars value={average || 0} readOnly />
        </div>
        <span className="small">{reviews.length} reviews</span>
      </div>
      <ul className="space-y-3">
        {reviews.map((r, i) => (
          <li key={i} className="rounded-xl border border-white/10 p-3 bg-[var(--surface-2)]">
            <div className="flex items-center justify-between">
              <RatingStars value={r.rating} readOnly />
              <span className="small">{new Date(r.createdAt).toLocaleString()}</span>
            </div>
            <p className="mt-2 text-[var(--text-2)]">{r.text}</p>
          </li>
        ))}
        {reviews.length === 0 && <li className="small text-[var(--text-4)]">ยังไม่มีคอมเมนต์บนอุปกรณ์นี้</li>}
      </ul>
    </div>
  );
}
