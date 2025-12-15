import {
  zodDate,
  zodEmail,
  zodEnum,
  zodNumber,
  zodObject,
  zodString,
  type zodInfer,
} from "@core/ui";
import { BLOOD_GROUP_ENUMS, GENDER_ENUMS } from "../../utils";

const teacherOnboardSchema = zodObject({
  firstName: zodString().min(1, "First name is required"),
  lastName: zodString().min(1, "Last name is is required"),
  gender: zodEnum(GENDER_ENUMS),
  dob: zodDate({ error: "Date of birth is required" }),
  spouseOrFatherName: zodString().min(1, "Spouse/Father's name is required"),
  correspondenceAddress: zodString().min(
    1,
    "Correspondence Address is required"
  ),
  permanentAddress: zodString().min(1, "Permanent Address is is required"),
  contactNumber: zodNumber().optional(),
  emergencyContactNumber: zodNumber().optional(),
  bloodGroup: zodEnum(BLOOD_GROUP_ENUMS),
  email: zodEmail("Invalid email address"),
  maritalStatus: zodString().min(1, "Marital Status is required"),
  aadharNumber: zodString().min(1, "Aadhar number is required"),
  panNumber: zodString().min(1, "PAN Number is required"),
  designation: zodString().min(1, "Designation is required"),
  experience: zodString().min(1, "Years of Experience is required"),
  accNumber: zodString().min(1, "Bank account number is required"),
  ifscCode: zodString().min(1, "IFSC Code is required"),
  branchName: zodString().min(1, "Branch Name is required"),
});

export type TeacherOnboardSchemaType = zodInfer<typeof teacherOnboardSchema>;

export { teacherOnboardSchema };
