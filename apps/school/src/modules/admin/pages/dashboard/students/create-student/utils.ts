import {
  zodDate,
  zodEmail,
  zodEnum,
  zodNumber,
  zodObject,
  zodString,
  type zodInfer,
} from "@core/ui";

export const GENDER_ENUMS = ["Male", "Female", "Prefer not to say"] as const;
export const CLASS_ENUMS = [
  "10",
  "9",
  "8",
  "7",
  "6",
  "5",
  "4",
  "3",
  "2",
  "1",
] as const;
export const BLOOD_GROUP_ENUMS = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
] as const;
export const PARENT_OCCUPATION_ENUMS = [
  "Self Employed",
  "Agriculture (Farmer)",
  "Private Job",
  "State Govt Employee",
  "Central Govt Employee",
  "PSU Employee",
  "Laborer",
  "Others",
] as const;

const studentOnboardSchema = zodObject({
  // Students Info
  usn: zodString().min(1, "USN is required"),
  firstName: zodString().min(1, "First name is required"),
  lastName: zodString().min(1, "Last name is is required"),
  gender: zodEnum(GENDER_ENUMS),
  dob: zodDate({ error: "Date of birth is required" }),
  aadharNumber: zodString(),
  eidNumber: zodString(),
  correspondenceAddress: zodString().min(
    1,
    "Correspondence Address is required"
  ),
  permanentAddress: zodString().min(1, "Permanent Address is is required"),
  class: zodEnum(CLASS_ENUMS),
  bloodGroup: zodEnum(BLOOD_GROUP_ENUMS),
  email: zodEmail("Invalid email address"),
  phoneNumber: zodNumber().optional(),
  religion: zodString().min(1, "Religion is required"),
  caste: zodString(),
  subCaste: zodString(),
  placeOfBirth: zodString().min(1, "Place of Birth is required"),

  // Parents Info
  fatherFirstName: zodString().min(1, "First name is required"),
  fatherLastName: zodString().min(1, "Last name is required"),
  fatherEmail: zodEmail("Invalid email address"),
  fatherPhoneNumber: zodNumber().optional(),
  fatherAadharNumber: zodString(),
  fatherPan: zodString(),
  fatherOccupation: zodString(),
  fatherHighestEducation: zodString(),
  fatherOfficeAddress: zodString(),

  motherFirstName: zodString().min(1, "First name is required"),
  motherLastName: zodString().min(1, "Last name is required"),
  motherEmail: zodEmail("Invalid email address").optional(),
  motherPhoneNumber: zodNumber().optional(),
  motherAadharNumber: zodString(),
  motherPan: zodString(),
  motherOccupation: zodString(),
  motherHighestEducation: zodString(),
  motherOfficeAddress: zodString(),
});

type StudentOnboardSchemaType = zodInfer<typeof studentOnboardSchema>;

export { studentOnboardSchema, type StudentOnboardSchemaType };
