"use client";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  name: string;
  price: string;
  bullets: string[];
  selected?: boolean;
  onSelect?: () => void;
};

export default function PackageCard({ name, price, bullets, selected, onSelect }: Props) {
  return (
    <Card className={cn("lift border border-white/10", selected && "outline outline-2 outline-[var(--ring)]")}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{name}</span>
          <span className="text-[var(--text-2)]">{price}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="text-sm text-[var(--text-3)] list-disc list-inside space-y-1">
          {bullets.map((b, i) => <li key={i}>{b}</li>)}
        </ul>
        <Button onClick={onSelect} className="mt-4 w-full" aria-pressed={selected}>
          {selected ? "Selected" : "Choose"}
        </Button>
      </CardContent>
    </Card>
  );
}
