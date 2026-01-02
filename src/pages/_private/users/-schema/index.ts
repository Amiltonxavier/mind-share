import z from "zod";

export const userSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  role: z.string().min(2).max(100),
});
