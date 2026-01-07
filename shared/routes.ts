
import { z } from 'zod';
import { forms, insertFormSchema } from './schema';

export const errorSchemas = {
  notFound: z.object({ message: z.string() }),
  internal: z.object({ message: z.string() }),
};

export const api = {
  forms: {
    list: {
      method: 'GET' as const,
      path: '/api/forms',
      input: z.object({
        q: z.string().optional(),
        category: z.string().optional(),
        state: z.string().optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof forms.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/forms/:id',
      responses: {
        200: z.custom<typeof forms.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    create: { // Mostly for seeding/admin
      method: 'POST' as const,
      path: '/api/forms',
      input: insertFormSchema,
      responses: {
        201: z.custom<typeof forms.$inferSelect>(),
      },
    },
    getCategories: {
        method: 'GET' as const,
        path: '/api/categories',
        responses: {
            200: z.array(z.string())
        }
    }
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
