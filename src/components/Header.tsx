import { Compass } from "lucide-react";

export default function Header() {
  return (
    <header className="flex h-14 items-center gap-2 px-4 shrink-0">
        <Compass className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-semibold text-foreground">
          Placement Prep Compass
        </h1>
    </header>
  );
}
