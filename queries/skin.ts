import { useQueryClient } from "@gorth-com/primitive/cores/tanstack/query";
import { useFetcherQuery, useFetcherMutation } from "@/utils/fetcher";
import type { SkinSummary } from "@/schemas/skin";
const key = ["account", "skin"] as const;
export function useSkins() {
  return useFetcherQuery<{ items: SkinSummary[] }>({
    url: "/skin",
    queryKey: key,
    queryOptions: { retry: false },
  });
}
export function useSkinMutation() {
  const queries = useQueryClient();
  return useFetcherMutation<
    unknown,
    | { action: "upload"; data: FormData }
    | { action: "activate" | "delete"; id: string }
  >({
    url: "/skin",
    mapVariables: (input, options) => ({
      ...options,
      ...(input.action === "upload"
        ? { url: "/skin", method: "POST", body: input.data }
        : input.action === "activate"
          ? { url: "/skin/active", method: "POST", body: { id: input.id } }
          : { url: "/skin", method: "DELETE", query: { id: input.id } }),
    }),
    mutationOptions: {
      onSuccess: () => queries.invalidateQueries({ queryKey: key }),
    },
  });
}
