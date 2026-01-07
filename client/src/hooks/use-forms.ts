import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { Form, InsertForm } from "@shared/schema";
import { z } from "zod";

// Helper for type safety on GET params
type SearchParams = z.infer<typeof api.forms.list.input>;

export function useForms(params?: SearchParams) {
  // Construct query key based on params to ensure caching works per search
  const queryKey = [api.forms.list.path, params];
  
  return useQuery({
    queryKey,
    queryFn: async () => {
      // Build URL with query params
      const url = new URL(api.forms.list.path, window.location.origin);
      if (params?.q) url.searchParams.append("q", params.q);
      if (params?.category) url.searchParams.append("category", params.category);
      if (params?.state) url.searchParams.append("state", params.state);

      const res = await fetch(url.toString(), { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch forms");
      
      return api.forms.list.responses[200].parse(await res.json());
    },
  });
}

export function useForm(id: number) {
  return useQuery({
    queryKey: [api.forms.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.forms.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch form");
      
      return api.forms.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

export function useCategories() {
  return useQuery({
    queryKey: [api.forms.getCategories.path],
    queryFn: async () => {
      const res = await fetch(api.forms.getCategories.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch categories");
      return api.forms.getCategories.responses[200].parse(await res.json());
    },
  });
}

export function useCreateForm() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: InsertForm) => {
      const res = await fetch(api.forms.create.path, {
        method: api.forms.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      
      if (!res.ok) throw new Error("Failed to create form");
      return api.forms.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.forms.list.path] });
    },
  });
}
