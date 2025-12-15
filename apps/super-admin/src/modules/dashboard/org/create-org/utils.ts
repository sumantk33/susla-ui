import { zodObject, zodString, type zodInfer } from "@core/ui";

const orgOnboardSchema = zodObject({
  name: zodString().min(1, "Name is required"),
  domain: zodString().min(1, "Domain is required"),
  contactNumber: zodString().min(1, "Contact number is required"),
});

export type OrgOnboardSchemaType = zodInfer<typeof orgOnboardSchema>;

export { orgOnboardSchema };
