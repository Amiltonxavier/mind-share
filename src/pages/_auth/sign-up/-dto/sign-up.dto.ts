import type z from "zod";
import type { signUpSchema } from "../-schema/sign-up";

export type SignUpDTO = z.infer<typeof signUpSchema>;
