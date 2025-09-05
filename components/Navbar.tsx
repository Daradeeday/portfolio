"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/works", label: "Works" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[var(--bg)]/60 border-b border-white/10">
      <nav className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex items-center justify-between py-4">
          <Link href="/" className="text-xl font-semibold tracking-tight lift" aria-label="Go to home">Day</Link>
          <div className="hidden md:flex items-center gap-1">
            {links.map(l => (
              <Link key={l.href}
                className={cn(
                  "px-3 py-2 rounded-xl text-sm hover:bg-white/5 focus-visible:ring-2",
                  pathname === l.href && "bg-white/10"
                )}
                href={l.href}>{l.label}</Link>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Button asChild>
              <a href="mailto:ddayrenger@gmail.com" aria-label="Send an email to Day">Let’s talk</a>
            </Button>
          </div>
        </div>
      </nav>
    </header>
  );
}
