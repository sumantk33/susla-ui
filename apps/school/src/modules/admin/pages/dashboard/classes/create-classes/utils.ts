import { zodObject, zodString, type zodInfer } from "@core/ui";

const classOnboardSchema = zodObject({
  class: zodString().min(1, "Class is required"),
  section: zodString().min(1, "Section is required"),
  inchargeTeacher: zodString(),
});

type ClassOnboardSchemaType = zodInfer<typeof classOnboardSchema>;

export { classOnboardSchema, type ClassOnboardSchemaType };
