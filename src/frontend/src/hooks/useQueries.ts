import type { Principal } from "@icp-sdk/core/principal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Package, Status, UserRole } from "../backend";
import { useActor } from "./useActor";

export interface Quote {
  id: bigint;
  text: string;
  author: string;
  createdAt: bigint;
}

// Extended actor type that includes quote methods (added in backend but not yet in generated ts binding)
type ActorWithQuotes = {
  getQuotes: () => Promise<Array<Quote>>;
  addQuote: (text: string, author: string) => Promise<void>;
  deleteQuote: (id: bigint) => Promise<void>;
};

export function useSubmitInquiry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params: {
      name: string;
      company: string;
      email: string;
      phone: string;
      btw: string;
      pkg: Package;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      await actor.submitInquiry(
        params.name,
        params.company || null,
        params.email,
        params.phone || null,
        params.btw || null,
        params.pkg,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inquiries"] });
    },
  });
}

export function useGetAllInquiries() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["inquiries"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllInquiries();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateInquiryStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params: { id: bigint; status: Status }) => {
      if (!actor) throw new Error("Actor not ready");
      await actor.updateInquiryStatus(params.id, params.status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inquiries"] });
    },
  });
}

export function useUpdateInquiryNotes() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params: { id: bigint; notes: string }) => {
      if (!actor) throw new Error("Actor not ready");
      await actor.updateInquiryNotes(params.id, params.notes);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inquiries"] });
    },
  });
}

export function useDeleteInquiry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      await actor.deleteInquiry(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inquiries"] });
    },
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAssignRole() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params: { user: Principal; role: UserRole }) => {
      if (!actor) throw new Error("Actor not ready");
      await actor.assignCallerUserRole(params.user, params.role);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["isAdmin"] });
    },
  });
}

export function useGetQuotes() {
  const { actor, isFetching } = useActor();
  return useQuery<Quote[]>({
    queryKey: ["quotes"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as unknown as ActorWithQuotes).getQuotes();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddQuote() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params: { text: string; author: string }) => {
      if (!actor) throw new Error("Actor not ready");
      await (actor as unknown as ActorWithQuotes).addQuote(
        params.text,
        params.author,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quotes"] });
    },
  });
}

export function useDeleteQuote() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      await (actor as unknown as ActorWithQuotes).deleteQuote(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quotes"] });
    },
  });
}

export { Package, Status, UserRole };
