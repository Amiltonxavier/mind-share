import z from "zod";

export const signUpSchema = z.object({
  email: z.string().email({
    message: "E-mail é obrigatório",
  }),
  password: z
    .string()
    .min(8, { message: "Senha deve ter pelo menos 8 caracteres" })
    .max(100)
    .nonempty({ message: "Senha é obrigatória" }),
  name: z
    .string()
    .min(2, { message: "Nome deve ter pelo menos 2 caracteres" })
    .max(100)
    .nonempty({ message: "Nome é obrigatório" }),
});
