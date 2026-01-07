import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Search, ArrowRight, Building2, Home as HomeIcon, Gavel, FileSignature, Briefcase, Users } from "lucide-react";
import { useForms } from "@/hooks/use-forms";
import { Navbar } from "@/components/Navbar";
import { FormCard } from "@/components/FormCard";

const CATEGORIES = [
  { name: "Real Estate", icon: HomeIcon, color: "text-blue-500", bg: "bg-blue-50" },
  { name: "Business", icon: Briefcase, color: "text-purple-500", bg: "bg-purple-50" },
  { name: "Family", icon: Users, color: "text-pink-500", bg: "bg-pink-50" },
  { name: "Legal", icon: Gavel, color: "text-slate-600", bg: "bg-slate-100" },
  { name: "Finance", icon: Building2, color: "text-green-500", bg: "bg-green-50" },
  { name: "Contracts", icon: FileSignature, color: "text-orange-500", bg: "bg-orange-50" },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [, setLocation] = useLocation();
  
  // Fetch popular forms for the featured section
  const { data: popularForms, isLoading } = useForms();
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 lg:pt-32">
        {/* Background Gradients */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold font-display tracking-tight text-foreground mb-6"
          >
            Legal documents, <span className="text-gradient">simplified.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            Access thousands of state-specific legal forms for business, real estate, and personal needs. Trusted by over 50,000 users.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto"
          >
            <form onSubmit={handleSearch} className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-200"></div>
              <div className="relative flex items-center bg-white rounded-2xl shadow-xl p-2 border border-border">
                <Search className="ml-4 h-6 w-6 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search for forms (e.g. 'Rental Agreement', 'NDA')..."
                  className="w-full px-4 py-3 text-lg outline-none bg-transparent placeholder:text-muted-foreground/70"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button 
                  type="submit"
                  className="px-6 py-3 bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl transition-all duration-200 hover:shadow-lg active:scale-95"
                >
                  Search
                </button>
              </div>
            </form>
            <div className="mt-4 flex flex-wrap justify-center gap-2 text-sm text-muted-foreground">
              <span>Popular:</span>
              <button onClick={() => setLocation('/search?q=NDA')} className="hover:text-primary underline decoration-dotted">NDA</button>
              <button onClick={() => setLocation('/search?q=Lease')} className="hover:text-primary underline decoration-dotted">Lease Agreement</button>
              <button onClick={() => setLocation('/search?q=Will')} className="hover:text-primary underline decoration-dotted">Last Will</button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-20 bg-secondary/30 border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold font-display">Browse by Category</h2>
            <a href="/categories" className="text-primary font-medium hover:underline flex items-center gap-1">
              View all <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          >
            {CATEGORIES.map((cat) => (
              <motion.div 
                key={cat.name}
                variants={item}
                onClick={() => setLocation(`/search?category=${encodeURIComponent(cat.name)}`)}
                className="group cursor-pointer flex flex-col items-center justify-center p-6 bg-background rounded-2xl border border-border shadow-sm hover:shadow-md hover:border-primary/20 hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`p-4 rounded-xl ${cat.bg} ${cat.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <cat.icon className="h-8 w-8" />
                </div>
                <h3 className="font-semibold text-foreground">{cat.name}</h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Forms */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold font-display mb-4">Trending Documents</h2>
            <p className="text-muted-foreground">The most downloaded forms this week.</p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-64 bg-secondary/50 rounded-xl animate-pulse"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {popularForms?.slice(0, 6).map((form) => (
                <FormCard key={form.id} form={form} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
