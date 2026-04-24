import type { ReactNode } from 'react';
import { ThemeToggle } from './ThemeToggle';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 glass border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
              <BookOpen size={24} />
            </div>
            <span className="text-xl font-bold gradient-text hidden sm:inline-block">
              Political Science Study
            </span>
            <span className="text-xl font-bold gradient-text sm:hidden">
              PSS
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="grow container mx-auto px-4 py-8">
        {children}
      </main>
      <footer className="border-t py-8 bg-muted/30">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© {new Date().getFullYear()} Political Science Study. All rights reserved.</p>
          <p className="mt-2 text-sm">Designed for excellence in education.</p>
        </div>
      </footer>
    </div>
  );
}
