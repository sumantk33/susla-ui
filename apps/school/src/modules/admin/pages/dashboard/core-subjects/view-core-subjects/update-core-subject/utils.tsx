import { zodObject, zodString, type zodInfer } from "@core/ui";

const coreSubjectUpdateSchema = zodObject({
  name: zodString().min(1, "Name is required"),
  description: zodString(),
});

export type CoreSubjectUpdateSchemaType = zodInfer<
  typeof coreSubjectUpdateSchema
>;

export { coreSubjectUpdateSchema };
