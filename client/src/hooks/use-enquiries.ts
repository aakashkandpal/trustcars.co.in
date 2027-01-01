import { useMutation } from "@tanstack/react-query";
import type { InsertEnquiry } from "@shared/schema";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xrpkdnpp";

export function useCreateEnquiry() {
  return useMutation({
    mutationFn: async ({ name, phone, message }: InsertEnquiry) => {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, phone, message }),
      });

      const result = await response.json().catch(() => null);
      if (!response.ok) {
        const formspreeMessage =
          result && typeof result === "object" && "errors" in result && Array.isArray(result.errors)
            ? result.errors
                .map((error: { message?: unknown }) => error.message)
                .filter((message: unknown): message is string => typeof message === "string")
                .join(" ")
            : "";

        throw new Error(formspreeMessage || "Could not send enquiry right now. Please try again.");
      }

      return result;
    },
  });
}
