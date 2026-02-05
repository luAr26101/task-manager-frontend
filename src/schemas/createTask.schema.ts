import { z } from "zod";

export const createTaskSchema = z.object({
  title: z
    .string()
    .max(100, { message: "Title must be maximum 100 characters" }),
  dueDate: z.date({ required_error: "Due date is required" }),
  description: z.string().max(500, {
    message: "Description cannot be more than 500 characters",
  }),
  status: z.enum(["todo", "inProgress", "completed"], {
    message: "Status is required",
  }),
  priority: z.enum(["low", "normal", "high"], {
    message: "Priority is required",
  }),
});
