import { Music2 } from "lucide-react";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-primary">
      <Music2 className="h-8 w-8" />
      <span className="font-headline">TuneMatch</span>
    </Link>
  );
}
