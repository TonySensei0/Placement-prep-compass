'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Compass, Book, BarChart, Moon, Sun, GitMerge, BrainCircuit } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Dashboard', icon: Compass },
  { href: '/resources', label: 'Resources', icon: Book },
  { href: '/insights', label: 'Insights', icon: BarChart },
  { href: '/roadmaps', label: 'Roadmaps', icon: GitMerge },
  { href: '/mind-maps', label: 'Mind Maps', icon: BrainCircuit },
];

export default function Header() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  return (
    <header className="flex h-16 items-center border-b bg-background/90 backdrop-blur-lg px-4 md:px-6 shrink-0 sticky top-0 z-50">
      <div className="flex items-center gap-6 w-full">
        <Link href="/" className="flex items-center gap-2 font-semibold mr-4">
          <Compass className="h-6 w-6 text-primary" />
          <span className="hidden sm:inline-block font-black text-lg uppercase tracking-wider">Prep Compass</span>
        </Link>
        <nav className="hidden md:flex items-center gap-1 text-sm font-bold uppercase">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "transition-colors px-4 py-2 rounded-md",
                pathname === item.href ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-primary/80 hover:text-primary-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 ml-auto">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
