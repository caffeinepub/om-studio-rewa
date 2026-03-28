import { useMutation, useQuery } from "@tanstack/react-query";
import type { Testimonial } from "../backend.d";
import { useActor } from "./useActor";

export function useTestimonials() {
  const { actor, isFetching } = useActor();
  return useQuery<Testimonial[]>({
    queryKey: ["testimonials"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTestimonials();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitContact() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      phone: string;
      message: string;
      serviceType: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.submitContactForm(
        data.name,
        data.email,
        data.phone,
        data.message,
        data.serviceType,
      );
    },
  });
}
