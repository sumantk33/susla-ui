import { zodObject, zodString, type zodInfer } from "@core/ui";

export type DefaultPasswordResponseProps = {
  default_password_admin: string;
  default_password_teacher: string;
  default_password_student: string;
};

export const DefaultPasswordUpdateSchema = zodObject({
  default_password_admin: zodString().min(1),
  default_password_teacher: zodString().min(1),
  default_password_student: zodString().min(1),
});

export type DefaultPasswordUpdateSchemaType = zodInfer<
  typeof DefaultPasswordUpdateSchema
>;
