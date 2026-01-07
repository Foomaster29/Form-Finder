
import { pgTable, text, serial, timestamp, varchar, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const forms = pgTable("forms", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(), // e.g., "Real Estate", "Business", "Family"
  state: varchar("state", { length: 2 }), // e.g., "CA", "NY", or null for federal/generic
  content: text("content"), // The actual text of the form or a markdown template
  fileType: varchar("file_type", { length: 10 }).default("text"), // text, pdf, docx
  isPopular: boolean("is_popular").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertFormSchema = createInsertSchema(forms).omit({ 
  id: true, 
  createdAt: true 
});

export type Form = typeof forms.$inferSelect;
export type InsertForm = z.infer<typeof insertFormSchema>;

export type SearchFormsRequest = {
  query?: string;
  category?: string;
  state?: string;
};
