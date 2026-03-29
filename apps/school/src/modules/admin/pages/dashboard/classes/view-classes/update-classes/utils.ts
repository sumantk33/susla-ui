import { zodObject, zodString, type zodInfer } from "@core/ui";

const classUpdateSchema = zodObject({
  name: zodString(),
  division: zodString(),
  teacher_in_charge: zodString(),
});

type ClassUpdateSchemaType = zodInfer<typeof classUpdateSchema>;

export { classUpdateSchema, type ClassUpdateSchemaType };
