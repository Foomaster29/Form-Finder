import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Search as SearchIcon, Filter, X } from "lucide-react";
import { useForms, useCategories } from "@/hooks/use-forms";
import { Navbar } from "@/components/Navbar";
import { FormCard } from "@/components/FormCard";
import { motion, AnimatePresence } from "framer-motion";

const STATES = ["CA", "NY", "TX", "FL", "IL", "PA", "OH", "GA", "NC", "MI"];

export default function SearchPage() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  
  const initialQuery = searchParams.get("q") || "";
  const initialCategory = searchParams.get("category") || "";
  const initialState = searchParams.get("state") || "";

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [stateFilter, setStateFilter] = useState(initialState);
  
  // Mobile filter drawer state
  const [showFilters, setShowFilters] = useState(false);

  const { data: forms, isLoading } = useForms({
    q: query,
    category,
    state: stateFilter
  });
  
  const { data: categories } = useCategories();

  // Debounce search update logic could be added here, currently relies on hook params

  const clearFilters = () => {
    setQuery("");
    setCategory("");
    setStateFilter("");
  };

  const hasActiveFilters = query || category || stateFilter;

  return (
    <div className="min-h-screen bg-secondary/30">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Filters Sidebar - Desktop */}
          <aside className="hidden lg:block w-72 shrink-0 space-y-8">
            <div className="bg-background rounded-xl p-6 border border-border shadow-sm sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold font-display text-lg">Filters</h3>
                {hasActiveFilters && (
                  <button 
                    onClick={clearFilters}
                    className="text-xs font-medium text-destructive hover:underline"
                  >
                    Clear all
                  </button>
                )}
              </div>

              <div className="space-y-6">
                <div>
                  <label className="text-sm font-semibold mb-3 block">Category</label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm cursor-pointer hover:text-primary transition-colors">
                      <input 
                        type="radio" 
                        name="category" 
                        checked={category === ""}
                        onChange={() => setCategory("")}
                        className="rounded border-border text-primary focus:ring-primary"
                      />
                      All Categories
                    </label>
                    {categories?.map((cat) => (
                      <label key={cat} className="flex items-center gap-2 text-sm cursor-pointer hover:text-primary transition-colors">
                        <input 
                          type="radio" 
                          name="category"
                          checked={category === cat}
                          onChange={() => setCategory(cat)}
                          className="rounded border-border text-primary focus:ring-primary"
                        />
                        {cat}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="w-full h-px bg-border"></div>

                <div>
                  <label className="text-sm font-semibold mb-3 block">State</label>
                  <select 
                    value={stateFilter}
                    onChange={(e) => setStateFilter(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  >
                    <option value="">All States</option>
                    {STATES.map(st => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="relative flex-1">
                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search forms..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-border bg-background shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden px-4 py-3 bg-white border border-border rounded-xl flex items-center gap-2 font-medium shadow-sm active:bg-secondary"
              >
                <Filter className="h-5 w-5" />
                Filters
              </button>
            </div>

            {/* Mobile Filters Drawer - Simple version */}
            {showFilters && (
              <div className="lg:hidden mb-6 p-4 bg-background rounded-xl border border-border space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold">Filters</h3>
                  <button onClick={() => setShowFilters(false)}><X className="h-5 w-5" /></button>
                </div>
                <select 
                  className="w-full p-2 border rounded-lg"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">All Categories</option>
                  {categories?.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <select 
                  className="w-full p-2 border rounded-lg"
                  value={stateFilter}
                  onChange={(e) => setStateFilter(e.target.value)}
                >
                  <option value="">All States</option>
                  {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            )}

            {/* Results */}
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="h-64 bg-secondary animate-pulse rounded-xl"></div>
                ))}
              </div>
            ) : forms && forms.length > 0 ? (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">Found {forms.length} results</p>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {forms.map((form) => (
                    <FormCard key={form.id} form={form} />
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="bg-secondary/50 p-6 rounded-full mb-4">
                  <SearchIcon className="h-10 w-10 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-bold font-display mb-2">No forms found</h3>
                <p className="text-muted-foreground max-w-sm">
                  Try adjusting your search terms or filters to find what you're looking for.
                </p>
                <button 
                  onClick={clearFilters}
                  className="mt-6 px-6 py-2 bg-white border border-border text-foreground font-medium rounded-lg hover:bg-secondary transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
