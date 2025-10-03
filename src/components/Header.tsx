import { Compass } from "lucide-react";

export default function Header() {
  return (
    <header className="flex h-14 items-center gap-2 border-b-2 border-border px-4 shrink-0">
        <Compass className="h-8 w-8 text-accent" />
        <h1 className="text-3xl font-bold text-foreground">
          Placement Prep Compass
        </h1>
    </header>
  );
}
