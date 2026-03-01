import { zodObject, zodString, type zodInfer } from "@core/ui";

const teacherUpdateSchema = zodObject({
  first_name: zodString().min(1, "First name is required"),
  last_name: zodString().min(1, "Last name is required"),
});

export type TeacherUpdateSchemaType = zodInfer<typeof teacherUpdateSchema>;

export { teacherUpdateSchema };
