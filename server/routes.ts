
import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { insertFormSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.forms.list.path, async (req, res) => {
    try {
        const query = req.query.q as string | undefined;
        const category = req.query.category as string | undefined;
        const state = req.query.state as string | undefined;
        
        const forms = await storage.getForms({ query, category, state });
        res.json(forms);
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
    }
  });

  app.get(api.forms.get.path, async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid ID" });

    const form = await storage.getForm(id);
    if (!form) return res.status(404).json({ message: "Form not found" });

    res.json(form);
  });

  app.post(api.forms.create.path, async (req, res) => {
    try {
      const input = insertFormSchema.parse(req.body);
      const form = await storage.createForm(input);
      res.status(201).json(form);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Internal Server Error" });
    }
  });

  app.get(api.forms.getCategories.path, async (req, res) => {
      const categories = await storage.getCategories();
      res.json(categories);
  });

  // Seed data if empty
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existing = await storage.getForms();
  if (existing.length > 0) return;

  const seeds = [
    {
      title: "Residential Lease Agreement",
      description: "Standard residential lease agreement for rental properties. Includes clauses for rent, security deposit, and maintenance.",
      category: "Real Estate",
      state: "CA",
      content: "RESIDENTIAL LEASE AGREEMENT\n\nThis Agreement is made on...",
      fileType: "text",
      isPopular: true
    },
    {
        title: "Non-Disclosure Agreement (NDA)",
        description: "Mutual non-disclosure agreement for business discussions. Protects confidential information shared between two parties.",
        category: "Business",
        state: "US", // Federal/General
        content: "NON-DISCLOSURE AGREEMENT\n\nThis Non-Disclosure Agreement...",
        fileType: "text",
        isPopular: true
    },
    {
        title: "Last Will and Testament",
        description: "Simple will template for personal asset distribution. Designates beneficiaries and an executor.",
        category: "Family",
        state: "NY",
        content: "LAST WILL AND TESTAMENT\n\nI, [Name], being of sound mind...",
        fileType: "text",
        isPopular: true
    },
    {
        title: "Employment Contract",
        description: "Standard employment contract outlining terms of employment, compensation, and benefits.",
        category: "Business",
        state: "TX",
        content: "EMPLOYMENT CONTRACT\n\nThis Employment Contract is entered into...",
        fileType: "text",
        isPopular: false
    },
    {
        title: "Bill of Sale (Vehicle)",
        description: "Legal document to transfer ownership of a motor vehicle from seller to buyer.",
        category: "Personal",
        state: "FL",
        content: "VEHICLE BILL OF SALE\n\nI, the undersigned seller...",
        fileType: "text",
        isPopular: true
    },
    {
        title: "Independent Contractor Agreement",
        description: "Contract for hiring freelance or independent contractor services.",
        category: "Business",
        state: "US",
        content: "INDEPENDENT CONTRACTOR AGREEMENT...",
        fileType: "text",
        isPopular: false
    }
  ];

  for (const seed of seeds) {
    await storage.createForm(seed);
  }
}
