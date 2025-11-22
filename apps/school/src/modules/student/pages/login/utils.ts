import { zodEmail, zodObject, zodString, type zodInfer } from "@core/ui";

const studentLoginSchema = zodObject({
  email: zodEmail("Invalid email address").min(1, "Email is required"),
  password: zodString().min(1, "Password is required"),
});

type StudentLoginSchemaType = zodInfer<typeof studentLoginSchema>;

export { studentLoginSchema, type StudentLoginSchemaType };
