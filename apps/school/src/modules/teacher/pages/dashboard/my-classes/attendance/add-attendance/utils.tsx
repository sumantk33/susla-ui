import { zodObject, zodString, zodDate, type zodInfer } from "@core/ui";

const fetchStudentsListForAttendanceSchema = zodObject({
  class_id: zodString().min(1, "Class is required"),
  date: zodDate({ error: "Date of attendance is required" }),
});

export type FetchStudentsListForAttendanceSchemaType = zodInfer<
  typeof fetchStudentsListForAttendanceSchema
>;

export { fetchStudentsListForAttendanceSchema };
