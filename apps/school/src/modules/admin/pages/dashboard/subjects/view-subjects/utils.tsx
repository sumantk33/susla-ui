import { zodObject, zodString, type zodInfer } from "@core/ui";

const subjectsFilterSchema = zodObject({
  core_subject_id: zodString().optional(),
  class_id: zodString().optional(),
  academic_year_id: zodString().min(1, "Academic year is required"),
});

export type SubjectsFilterSchemaType = zodInfer<typeof subjectsFilterSchema>;

export const constructGetSubjectsPayload = (
  value: SubjectsFilterSchemaType
) => {
  const payload = {
    ...(value.core_subject_id && {
      core_subject_id: value.core_subject_id,
    }),
    ...(value.class_id && { class_id: value.class_id }),
    academic_year_id: value.academic_year_id,
  };
  return payload;
};

export { subjectsFilterSchema };
