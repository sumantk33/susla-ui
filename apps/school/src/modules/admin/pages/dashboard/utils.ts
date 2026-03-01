export const GENDER_ENUMS = ["Male", "Female", "Other"] as const;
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
export const MARITAL_STATUS_ENUMS = ['Unmarried', 'Married', 'Divorced', 'Widowed'] as const;
export const SECTION_ENUMS = ["A", "B", "C", "D"] as const;
export const CLASS_FILTER_OPTIONS = CLASS_ENUMS.map((c) => ({
  label: c,
  value: c,
}));
