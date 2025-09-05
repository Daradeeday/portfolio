"use client";
import { useId } from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import RatingStars from "@/components/RatingStars";
import { motion } from "framer-motion";

type Props = {
  project: any;
  onOpen: (p: Project) => void;
  average?: number;
  reviewsCount?: number;
};

export default function ProjectCard({ project, onOpen, average, reviewsCount }: Props) {
  const id = useId();
  return (
    <motion.button
      layout
      whileHover={{ y: -4 }}
      className="text-left rounded-2xl overflow-hidden lift surface border border-white/5"
      onClick={() => onOpen(project)}
      aria-labelledby={id}
    >
      <div className="aspect-[16/9] relative">
        <Image src={project.images[0]} alt={project.title} fill className="object-cover" />
      </div>
      <div className="p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Badge>{project.category}</Badge>
          <span className="small">{project.year}</span>
        </div>
        <h4 id={id} className="text-lg font-semibold">{project.title}</h4>
        <div className="flex flex-wrap gap-2">
          {project.tech.map(t => <Badge key={t} className="bg-white/5">{t}</Badge>)}
        </div>
        <div className="flex items-center justify-between">
          <RatingStars value={average ?? project.ratingSeed ?? 4.6} readOnly />
          <span className="small">{reviewsCount ?? 0} reviews</span>
        </div>
      </div>
    </motion.button>
  );
}
