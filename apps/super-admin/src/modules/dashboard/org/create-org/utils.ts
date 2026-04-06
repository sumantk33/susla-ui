import { zodObject, zodString, type zodInfer } from "@core/ui";

const orgOnboardSchema = zodObject({
  name: zodString().min(1, "Name is required"),
  domain: zodString().optional(),
  contact: zodString()
    .min(10, "Phone number must be 10 digits")
    .max(10, "Phone number must be 10 digits"),
});

export type OrgOnboardSchemaType = zodInfer<typeof orgOnboardSchema>;

export { orgOnboardSchema };
