import {
  zodDate,
  zodEmail,
  zodEnum,
  zodObject,
  zodString,
  type zodInfer,
} from "@core/ui";
import {
  BLOOD_GROUP_ENUMS,
  GENDER_ENUMS,
  MARITAL_STATUS_ENUMS,
} from "../../utils";

const teacherOnboardSchema = zodObject({
  first_name: zodString().min(1, "First name is required"),
  last_name: zodString().min(1, "Last name is is required"),
  gender: zodEnum(GENDER_ENUMS),
  date_of_birth: zodDate({ error: "Date of birth is required" }),
  father_or_husband_name: zodString().min(
    1,
    "Spouse/Father's name is required",
  ),
  correspondence_address: zodString().min(
    1,
    "Correspondence Address is required",
  ),
  permanent_address: zodString().min(1, "Permanent Address is is required"),
  contact_number: zodString()
    .min(10, "Phone number must be 10 digits")
    .max(10, "Phone number must be 10 digits"),
  emergency_contact_number: zodString()
    .min(10, "Phone number must be 10 digits")
    .max(10, "Phone number must be 10 digits"),
  blood_group: zodEnum(BLOOD_GROUP_ENUMS),
  email: zodEmail("Invalid email address"),
  marital_status: zodEnum(MARITAL_STATUS_ENUMS),
  aadhaar_no: zodString().min(1, "Aadhar number is required"),
  pan_number: zodString().min(1, "PAN Number is required"),
  designation: zodString().min(1, "Designation is required"),
  experience: zodString().min(1, "Years of Experience is required"),
  account_number: zodString().min(1, "Bank account number is required"),
  ifsc_code: zodString().min(1, "IFSC Code is required"),
  branch_name: zodString().min(1, "Branch Name is required"),
});

export type TeacherOnboardSchemaType = zodInfer<typeof teacherOnboardSchema>;

export interface CreateTeacherPayload extends Omit<
  TeacherOnboardSchemaType,
  "date_of_birth"
> {
  date_of_birth: string; // Ommiting as we are sending in YYYY-MM-DD format
}

export interface TeacherType extends CreateTeacherPayload {
  user_id: string;
  name: string;
}

export { teacherOnboardSchema };
