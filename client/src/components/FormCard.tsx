import { Link } from "wouter";
import { FileText, ArrowRight, ShieldCheck, MapPin } from "lucide-react";
import type { Form } from "@shared/schema";
import { motion } from "framer-motion";

interface FormCardProps {
  form: Form;
}

export function FormCard({ form }: FormCardProps) {
  return (
    <Link href={`/forms/${form.id}`}>
      <motion.div 
        whileHover={{ y: -4 }}
        className="group relative flex flex-col h-full bg-card hover:bg-secondary/30 border border-border rounded-xl p-5 shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300 cursor-pointer overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <ArrowRight className="h-5 w-5 text-primary -translate-x-2 group-hover:translate-x-0 transition-transform duration-300" />
        </div>

        <div className="flex items-start justify-between mb-4">
          <div className="p-3 bg-primary/5 text-primary rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
            <FileText className="h-6 w-6" />
          </div>
          {form.isPopular && (
            <span className="px-2 py-1 text-xs font-semibold text-amber-700 bg-amber-100 rounded-full border border-amber-200 flex items-center gap-1">
              <ShieldCheck className="h-3 w-3" /> Popular
            </span>
          )}
        </div>

        <div className="flex-1">
          <h3 className="text-lg font-bold font-display text-foreground mb-2 group-hover:text-primary transition-colors">
            {form.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {form.description}
          </p>
        </div>

        <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
          <span className="text-xs font-medium px-2 py-1 bg-secondary rounded-md text-secondary-foreground">
            {form.category}
          </span>
          {form.state && (
            <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
              <MapPin className="h-3 w-3" /> {form.state}
            </span>
          )}
        </div>
      </motion.div>
    </Link>
  );
}
