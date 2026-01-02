import type z from "zod";
import type { userSchema } from "../-schema";

export type UserDTO = z.infer<typeof userSchema>;
