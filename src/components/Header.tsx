import { Compass } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur md:px-8">
      <div className="flex items-center gap-2">
        <Compass className="h-6 w-6 text-primary" />
        <h1 className="font-headline text-xl font-bold tracking-tighter text-foreground">
          Placement Prep Compass
        </h1>
      </div>
    </header>
  );
}
