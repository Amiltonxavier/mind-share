import type z from "zod";
import type { newIdeaSchema } from "../-schema";

export type NewIdeaDTO = z.infer<typeof newIdeaSchema>;
