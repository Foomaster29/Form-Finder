import { useRoute } from "wouter";
import { useForm } from "@/hooks/use-forms";
import { Navbar } from "@/components/Navbar";
import { 
  ArrowLeft, Download, Printer, Share2, 
  FileText, Shield, CheckCircle2, AlertCircle 
} from "lucide-react";
import { Link } from "wouter";

export default function Detail() {
  const [, params] = useRoute("/forms/:id");
  const id = parseInt(params?.id || "0");
  const { data: form, isLoading, error } = useForm(id);

  if (isLoading) return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8 animate-pulse">
        <div className="h-8 w-32 bg-secondary rounded mb-8"></div>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="h-12 w-3/4 bg-secondary rounded"></div>
            <div className="h-96 bg-secondary rounded"></div>
          </div>
          <div className="h-64 bg-secondary rounded"></div>
        </div>
      </div>
    </div>
  );

  if (!form || error) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background">
      <AlertCircle className="h-12 w-12 text-destructive mb-4" />
      <h2 className="text-xl font-bold">Form not found</h2>
      <Link href="/search" className="mt-4 text-primary hover:underline">Back to search</Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-secondary/20">
      <Navbar />
      
      <div className="bg-background border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <Link href="/search" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-1" /> Back to Search
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                  {form.category}
                </span>
                {form.state && (
                  <span className="px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold border border-border">
                    {form.state}
                  </span>
                )}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">
                {form.title}
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl">
                {form.description}
              </p>
            </div>
            
            <div className="flex gap-3">
              <button 
                onClick={() => window.print()}
                className="p-3 bg-secondary hover:bg-secondary/80 rounded-xl border border-border transition-colors text-foreground"
                title="Print"
              >
                <Printer className="h-5 w-5" />
              </button>
              <button 
                className="p-3 bg-secondary hover:bg-secondary/80 rounded-xl border border-border transition-colors text-foreground"
                title="Share"
              >
                <Share2 className="h-5 w-5" />
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl shadow-lg shadow-primary/25 hover:bg-primary/90 hover:shadow-xl transition-all active:scale-95">
                <Download className="h-5 w-5" />
                Download PDF
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Content / Preview */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-background rounded-2xl shadow-sm border border-border p-8 min-h-[600px] relative">
              <div className="absolute top-4 right-4 px-3 py-1 bg-secondary text-xs font-mono rounded text-muted-foreground uppercase">
                Preview
              </div>
              
              <div className="prose prose-slate max-w-none">
                {form.content ? (
                  <div className="font-serif whitespace-pre-wrap leading-loose">
                    {form.content}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-96 text-muted-foreground bg-secondary/20 rounded-xl border-2 border-dashed border-border">
                    <FileText className="h-16 w-16 mb-4 opacity-50" />
                    <p>Preview not available for this file type.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-background rounded-xl p-6 border border-border shadow-sm">
              <h3 className="font-bold font-display text-lg mb-4 flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-600" />
                Legal Compliance
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" />
                  <span>Updated for 2024 regulations</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" />
                  <span>Verified by legal professionals</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" />
                  <span>Standard format accepted in courts</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-primary/5 to-purple-500/5 rounded-xl p-6 border border-primary/10">
              <h3 className="font-bold text-lg mb-2">Need Help?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Not sure if this is the right form for you? Our guide can help you decide.
              </p>
              <button className="w-full py-2.5 text-sm font-semibold text-primary bg-white border border-primary/20 rounded-lg hover:bg-primary/5 transition-colors">
                View Guide
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
