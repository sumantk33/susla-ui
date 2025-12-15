import { zodEmail, zodObject, zodString, type zodInfer } from "@core/ui";

const adminLoginSchema = zodObject({
  email: zodEmail("Invalid email address").min(1, "Email is required"),
  password: zodString().min(1, "Password is required"),
});

type AdminLoginSchemaType = zodInfer<typeof adminLoginSchema>;

export { adminLoginSchema, type AdminLoginSchemaType };
