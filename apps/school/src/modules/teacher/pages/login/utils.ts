import { zodEmail, zodObject, zodString, type zodInfer } from "@core/ui";

const teacherLoginSchema = zodObject({
  email: zodEmail("Invalid email address").min(1, "Email is required"),
  password: zodString().min(1, "Password is required"),
  submitError: zodString(),
});

type TeacherLoginSchemaType = zodInfer<typeof teacherLoginSchema>;

export { teacherLoginSchema, type TeacherLoginSchemaType };
