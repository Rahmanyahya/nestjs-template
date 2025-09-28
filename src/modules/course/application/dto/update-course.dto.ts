import { z } from "zod";

export const UpdateCourseSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(3).optional(),
  description: z.string().optional(),
});

export type UpdateCourseRequest = z.infer<typeof UpdateCourseSchema>;
