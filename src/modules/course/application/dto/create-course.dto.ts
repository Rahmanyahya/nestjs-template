import { z } from "zod";

export const CreateCourseSchema = z.object({
  title: z.string().min(3),
  description: z.string().optional(),
});

export type CreateCourseRequest = z.infer<typeof CreateCourseSchema>;
