import z from "zod";

export const newIdeaSchema = z.object({
  title: z.string().min(2).max(100),
  description: z.string().min(2).max(500),
});
