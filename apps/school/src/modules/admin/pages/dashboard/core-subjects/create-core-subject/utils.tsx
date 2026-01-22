import { zodObject, zodString, type zodInfer } from "@core/ui";

const coreSubjectOnboardSchema = zodObject({
  name: zodString().min(1, "Name is required"),
  description: zodString(),
});

export type CoreSubjectOnboardSchemaType = zodInfer<
  typeof coreSubjectOnboardSchema
>;

export { coreSubjectOnboardSchema };
