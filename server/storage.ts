
import { forms, type Form, type InsertForm, type SearchFormsRequest } from "@shared/schema";
import { db } from "./db";
import { eq, ilike, and, or, desc } from "drizzle-orm";

export interface IStorage {
  getForms(params?: SearchFormsRequest): Promise<Form[]>;
  getForm(id: number): Promise<Form | undefined>;
  createForm(form: InsertForm): Promise<Form>;
  getCategories(): Promise<string[]>;
}

export class DatabaseStorage implements IStorage {
  async getForms(params?: SearchFormsRequest): Promise<Form[]> {
    const conditions = [];

    if (params?.query) {
      const search = `%${params.query}%`;
      conditions.push(or(
        ilike(forms.title, search),
        ilike(forms.description, search)
      ));
    }

    if (params?.category) {
      conditions.push(eq(forms.category, params.category));
    }

    if (params?.state) {
        // Simple state filter
      conditions.push(or(eq(forms.state, params.state), eq(forms.state, "US"))); // Include federal
    }

    return await db.select()
      .from(forms)
      .where(and(...conditions))
      .orderBy(desc(forms.createdAt));
  }

  async getForm(id: number): Promise<Form | undefined> {
    const [form] = await db.select().from(forms).where(eq(forms.id, id));
    return form;
  }

  async createForm(insertForm: InsertForm): Promise<Form> {
    const [form] = await db.insert(forms).values(insertForm).returning();
    return form;
  }

  async getCategories(): Promise<string[]> {
      const results = await db.selectDistinct({ category: forms.category }).from(forms);
      return results.map(r => r.category).sort();
  }
}

export const storage = new DatabaseStorage();
