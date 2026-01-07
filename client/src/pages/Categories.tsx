import { useCategories } from "@/hooks/use-forms";
import { Navbar } from "@/components/Navbar";
import { Link } from "wouter";
import { FolderOpen } from "lucide-react";

export default function Categories() {
  const { data: categories, isLoading } = useCategories();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold font-display mb-4">Browse Categories</h1>
          <p className="text-lg text-muted-foreground">Explore our extensive library of legal documents by topic.</p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <div key={i} className="h-32 bg-secondary animate-pulse rounded-xl"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categories?.map((category) => (
              <Link key={category} href={`/search?category=${encodeURIComponent(category)}`}>
                <div className="group bg-card hover:bg-secondary/40 border border-border p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col items-center text-center h-full hover:-translate-y-1">
                  <div className="p-4 bg-primary/5 rounded-full text-primary mb-4 group-hover:scale-110 transition-transform">
                    <FolderOpen className="h-8 w-8" />
                  </div>
                  <h3 className="text-lg font-bold font-display text-foreground group-hover:text-primary transition-colors">
                    {category}
                  </h3>
                  <span className="text-sm text-muted-foreground mt-2">
                    Browse Forms &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
