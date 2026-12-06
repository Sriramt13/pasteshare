import { z } from "zod";

export const createPasteSchema = z.object({
    content: z
        .string()
        .refine((value) => value.trim().length > 0, {
            message: "Content cannot be empty",
        }),

    ttl_seconds: z
        .number()
        .int()
        .min(1)
        .max(2147483647)
        .optional(),

    max_views: z
        .number()
        .int()
        .min(1)
        .max(2147483647)
        .optional(),
});