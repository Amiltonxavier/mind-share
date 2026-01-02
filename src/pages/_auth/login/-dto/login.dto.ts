import type z from "zod";
import type { loginSchema } from "../-schema/login";

export type LoginDTO = z.infer<typeof loginSchema>;
