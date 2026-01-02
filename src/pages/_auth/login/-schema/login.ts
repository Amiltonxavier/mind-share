import z from "zod";

export const loginSchema = z.object({
  email: z.string().email({ message: "E-mail é obrigatório" }).min(2).max(100),
  password: z
    .string({ message: "Senha é obrigatória" })
    .min(6, { message: "Senha deve ter pelo menos 6 caracteres" })
    .max(100),
});
