import { z } from "zod";
export const noteInput = z.string().trim().min(1).max(240);
