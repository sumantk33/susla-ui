import { zodEmail, zodString, type zodInfer } from "@core/ui";

import { zodObject } from "@core/ui";

export const adminOnboardSchema = zodObject({
  first_name: zodString().min(1, "First name is required"),
  last_name: zodString().min(1, "Last name is required"),
  email: zodEmail().min(1, "Email is required"),
  password: zodString().min(1, "Password is required"),
  org_name: zodString().min(1, "Organization name is required"),
  user_type: zodString().min(1, "User type is required"),
});

export type AdminOnboardSchemaType = zodInfer<typeof adminOnboardSchema>;
