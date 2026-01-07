import { Link, useLocation } from "wouter";
import { Search, FileText } from "lucide-react";

export function Navbar() {
  const [location] = useLocation();

  const isActive = (path: string) => location === path;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-primary text-primary-foreground p-1.5 rounded-lg group-hover:scale-105 transition-transform duration-200">
              <FileText className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold font-display tracking-tight text-foreground">
              FormSearchr
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link 
              href="/" 
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive("/") ? "text-primary" : "text-muted-foreground"
              }`}
            >
              Home
            </Link>
            <Link 
              href="/search" 
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive("/search") ? "text-primary" : "text-muted-foreground"
              }`}
            >
              Browse Forms
            </Link>
            <Link 
              href="/categories" 
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive("/categories") ? "text-primary" : "text-muted-foreground"
              }`}
            >
              Categories
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/search">
            <button className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground bg-secondary/50 hover:bg-secondary rounded-full border border-transparent hover:border-border transition-all duration-200 w-48 lg:w-64">
              <Search className="h-4 w-4" />
              <span>Search documents...</span>
            </button>
          </Link>
          <button className="hidden md:block px-4 py-2 text-sm font-semibold text-primary-foreground bg-primary rounded-lg shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:bg-primary/90 transition-all duration-200">
            Sign In
          </button>
        </div>
      </div>
    </nav>
  );
}
