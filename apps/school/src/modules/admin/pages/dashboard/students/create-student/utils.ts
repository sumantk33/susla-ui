import {
  zodDate,
  zodEmail,
  zodEnum,
  zodObject,
  zodString,
  type zodInfer,
} from "@core/ui";
import { BLOOD_GROUP_ENUMS, CLASS_ENUMS, GENDER_ENUMS } from "../../utils";
import type { USER_TYPES } from "../../config";

const modifyPhoneNumberBeforeUploading = (number: string) => {
  if (number === "") {
    return "";
  }
  return `$+91${number}`;
};

interface SiblingInfo {
  full_name: string;
  usn: string;
}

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
  email: zodEmail("Invalid email address").min(1),
  phoneNumber: zodString()
    .min(10, "Phone number must be 10 digits")
    .max(10, "Phone number must be 10 digits"),
  religion: zodString().min(1, "Religion is required"),
  caste: zodString(),
  subCaste: zodString(),
  placeOfBirth: zodString().min(1, "Place of Birth is required"),

  // Parents Info
  fatherFirstName: zodString().min(1, "First name is required"),
  fatherLastName: zodString().min(1, "Last name is required"),
  fatherEmail: zodString()
    .email("Invalid email address")
    .or(zodString().length(0))
    .optional(),
  fatherPhoneNumber: zodString().optional(),
  fatherAadharNumber: zodString(),
  fatherPan: zodString(),
  fatherOccupation: zodString(),
  fatherHighestEducation: zodString(),
  fatherOfficeAddress: zodString(),

  motherFirstName: zodString().min(1, "First name is required"),
  motherLastName: zodString().min(1, "Last name is required"),
  motherEmail: zodString()
    .email("Invalid email address")
    .or(zodString().length(0))
    .optional(),
  motherPhoneNumber: zodString().optional(),
  motherAadharNumber: zodString(),
  motherPan: zodString(),
  motherOccupation: zodString(),
  motherHighestEducation: zodString(),
  motherOfficeAddress: zodString(),
});

type StudentOnboardSchemaType = zodInfer<typeof studentOnboardSchema>;

type CreateStudentPayload = {
  email: string;
  full_name: string;
  user_type: typeof USER_TYPES.STUDENT;
  student: {
    usn: string;
    first_name: string;
    last_name: string;
    class_of_admission: string;
    dob: string; // YYYY-MM-DD format
    gender: string;
    aadhar_no: string;
    eid_no: string;
    mobile_no: string;
    correspondence_address: string;
    permanent_address: string;
    blood_group: string;
    nationality: string;
  };
  father: {
    first_name: string;
    last_name: string;
    phone_no: string;
    aadhar_no: string;
    occupation: string;
    office_address: string;
    highest_education: string;
    pan: string;
  };
  mother: {
    first_name: string;
    last_name: string;
    phone_no: string;
    aadhar_no: string;
    occupation: string;
    office_address: string;
    highest_education: string;
    pan: string;
  };
  siblings: SiblingInfo[];
};

export {
  studentOnboardSchema,
  type StudentOnboardSchemaType,
  type CreateStudentPayload,
  modifyPhoneNumberBeforeUploading,
  type SiblingInfo,
};
