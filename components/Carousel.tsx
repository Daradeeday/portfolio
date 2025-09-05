"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

type Props = {
  images: string[];
  alt: string;
};

export default function Carousel({ images, alt }: Props) {
  const [idx, setIdx] = useState(0);
  const prev = () => setIdx((p) => (p - 1 + images.length) % images.length);
  const next = () => setIdx((p) => (p + 1) % images.length);

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-xl">
        <Image src={images[idx]} alt={alt} width={1600} height={900} className="w-full h-auto object-cover" />
      </div>
      {images.length > 1 && (
        <>
          <button className="absolute top-1/2 -translate-y-1/2 left-2 p-2 rounded-xl bg-black/40 hover:bg-black/60"
            aria-label="Previous image" onClick={prev}>
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button className="absolute top-1/2 -translate-y-1/2 right-2 p-2 rounded-xl bg-black/40 hover:bg-black/60"
            aria-label="Next image" onClick={next}>
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}
      <div className="flex gap-2 mt-3 justify-center">
        {images.map((_, i) => (
          <button key={i} aria-label={`Go to slide ${i+1}`}
            className={`w-2 h-2 rounded-full ${i===idx?'bg-white':'bg-white/30'}`}
            onClick={() => setIdx(i)} />
        ))}
      </div>
    </div>
  );
}
