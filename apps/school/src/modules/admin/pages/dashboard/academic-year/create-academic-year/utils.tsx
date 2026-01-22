import { zodObject, zodString, type zodInfer } from "@core/ui";

const academicYearOnboardSchema = zodObject({
  start_year: zodString({ error: "Start date is required" }),
  end_year: zodString({ error: "End date is required" }),
});

export type AcademicYearOnboardSchemaType = zodInfer<
  typeof academicYearOnboardSchema
>;

export { academicYearOnboardSchema };
