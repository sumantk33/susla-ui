import { zodNumber, zodObject, zodString, type zodInfer } from "@core/ui";

const subjectOnboardSchema = zodObject({
  core_subject_id: zodString().min(1, "Core subject is required"),
  class_id: zodString().min(1, "Class is required"),
  section: zodString().min(1, "Section is required"),
  academic_year_id: zodString().min(1, "Academic year is required"),
  teacher_in_charge_id: zodString().min(1, "Teacher in charge is required"),
  total_students_enrolled: zodNumber().min(
    1,
    "Total students enrolled must be greater than 0"
  ),
});

export type SubjectOnboardSchemaType = zodInfer<typeof subjectOnboardSchema>;

export { subjectOnboardSchema };
