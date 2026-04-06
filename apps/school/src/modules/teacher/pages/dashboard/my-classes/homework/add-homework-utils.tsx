import { zodDate, zodString, type zodInfer } from "@core/ui";
import { zodObject } from "@core/ui";

export const addHomeworkSchema = zodObject({
  title: zodString().min(1, "Title is required"),
  description: zodString(),
  due_date: zodDate({ error: "Due date is required" }),
  class_id: zodString().min(1, "Class is required"),
  subject_name: zodString().min(1, "Subject is required"),
});

export type AddHomeworkSchemaType = zodInfer<typeof addHomeworkSchema>;
