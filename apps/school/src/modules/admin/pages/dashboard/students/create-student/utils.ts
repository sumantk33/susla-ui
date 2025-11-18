import z from "zod";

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

const studentOnboardSchema = z.object({
  // Students Info
  usn: z.string().min(1),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  gender: z.enum(GENDER_ENUMS),
  dob: z.date({ error: "Date of birth is required" }),
  aadharNumber: z.string(),
  eidNumber: z.string(),
  correspondenceAddress: z.string().min(1),
  permanentAddress: z.string().min(1),
  class: z.enum(CLASS_ENUMS),
  bloodGroup: z.enum(BLOOD_GROUP_ENUMS),
  email: z.email("Invalid email format"),
  phoneNumber: z.number().optional(),
  religion: z.string().min(1),
  caste: z.string(),
  subCaste: z.string(),
  placeOfBirth: z.string().min(1),

  // Parents Info
  fatherFirstName: z.string().min(1),
  fatherLastName: z.string().min(1),
  fatherEmail: z.email("Invalid email format"),
  fatherPhoneNumber: z.number().optional(),
  fatherAadharNumber: z.string(),
  fatherPan: z.string(),
  fatherOccupation: z.string(),
  fatherHighestEducation: z.string(),
  fatherOfficeAddress: z.string(),

  motherFirstName: z.string().min(1),
  motherLastName: z.string().min(1),
  motherEmail: z.email("Invalid email format"),
  motherPhoneNumber: z.number().optional(),
  motherAadharNumber: z.string(),
  motherPan: z.string(),
  motherOccupation: z.string(),
  motherHighestEducation: z.string(),
  motherOfficeAddress: z.string(),
});

type StudentOnboardSchemaType = z.infer<typeof studentOnboardSchema>;

export { studentOnboardSchema, type StudentOnboardSchemaType };
