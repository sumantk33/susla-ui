import { zodObject, zodString, type zodInfer } from "@core/ui";

const classUpdateSchema = zodObject({
  name: zodString(),
  division: zodString(),
  inchargeTeacher: zodString(),
});

type ClassUpdateSchemaType = zodInfer<typeof classUpdateSchema>;

export { classUpdateSchema, type ClassUpdateSchemaType };
