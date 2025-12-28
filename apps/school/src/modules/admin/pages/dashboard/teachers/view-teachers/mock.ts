export type TeacherMockType = {
  id: string;
  firstName: string;
  lastName: string;
  gender: "male" | "female" | "other";
  dob: Date;
  spouseOrFatherName: string;
  correspondenceAddress: string;
  permanentAddress: string;
  contactNumber?: number;
  emergencyContactNumber?: number;
  bloodGroup: "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-";
  email: string;
  maritalStatus: string;
  aadharNumber: string;
  panNumber: string;
  designation: string;
  experience: string;
  accNumber: string;
  ifscCode: string;
  branchName: string;
  classes: string[];
  assignedHours: number;
};

export const teachersMock: TeacherMockType[] = [
  {
    id: "tch001",
    firstName: "Sunita",
    lastName: "Rao",
    gender: "female",
    dob: new Date("1985-06-12"),
    spouseOrFatherName: "Ramesh Rao",
    correspondenceAddress: "12 MG Road, Bengaluru, Karnataka",
    permanentAddress: "12 MG Road, Bengaluru, Karnataka",
    contactNumber: 9876543210,
    emergencyContactNumber: 9123456789,
    bloodGroup: "B+",
    email: "sunita.rao@school.edu",
    maritalStatus: "Married",
    aadharNumber: "1234-5678-9012",
    panNumber: "ABCDE1234F",
    designation: "Primary School Teacher",
    experience: "10 years",
    accNumber: "123456789012",
    ifscCode: "SBIN0001234",
    branchName: "MG Road Branch",
    classes: ["9 A", "10 B", "11 A", "12 B"],
    assignedHours: 45,
  },
  {
    id: "tch002",
    firstName: "Amit",
    lastName: "Kulkarni",
    gender: "male",
    dob: new Date("1980-02-18"),
    spouseOrFatherName: "Shivaji Kulkarni",
    correspondenceAddress: "45 FC Road, Pune, Maharashtra",
    permanentAddress: "45 FC Road, Pune, Maharashtra",
    contactNumber: 9988776655,
    emergencyContactNumber: 9876543211,
    bloodGroup: "O+",
    email: "amit.kulkarni@school.edu",
    maritalStatus: "Married",
    aadharNumber: "2345-6789-0123",
    panNumber: "PQRSX5678L",
    designation: "Mathematics Teacher",
    experience: "15 years",
    accNumber: "234567890123",
    ifscCode: "HDFC0000456",
    branchName: "Pune FC Road Branch",
    classes: ["10 A", "11 B", "12 A", "9 B"],
    assignedHours: 48,
  },
  {
    id: "tch003",
    firstName: "Neha",
    lastName: "Malhotra",
    gender: "female",
    dob: new Date("1990-09-05"),
    spouseOrFatherName: "Anil Malhotra",
    correspondenceAddress: "78 Lajpat Nagar, New Delhi",
    permanentAddress: "78 Lajpat Nagar, New Delhi",
    contactNumber: 9012345678,
    emergencyContactNumber: 9812345678,
    bloodGroup: "A+",
    email: "neha.malhotra@school.edu",
    maritalStatus: "Single",
    aadharNumber: "3456-7890-1234",
    panNumber: "LMNOP4321Q",
    designation: "English Teacher",
    experience: "6 years",
    accNumber: "345678901234",
    ifscCode: "ICIC0000789",
    branchName: "Lajpat Nagar Branch",
    classes: ["10 A", "10 B", "11 A", "11 B", "12 A"],
    assignedHours: 40,
  },
  {
    id: "tch004",
    firstName: "Rajesh",
    lastName: "Iyer",
    gender: "male",
    dob: new Date("1978-11-21"),
    spouseOrFatherName: "Venkatesh Iyer",
    correspondenceAddress: "22 Anna Nagar, Chennai, Tamil Nadu",
    permanentAddress: "22 Anna Nagar, Chennai, Tamil Nadu",
    contactNumber: 9090909090,
    emergencyContactNumber: 9898989898,
    bloodGroup: "AB+",
    email: "rajesh.iyer@school.edu",
    maritalStatus: "Married",
    aadharNumber: "4567-8901-2345",
    panNumber: "ZXCVB9876M",
    designation: "Science Teacher",
    experience: "20 years",
    accNumber: "456789012345",
    ifscCode: "SBIN0009876",
    branchName: "Anna Nagar Branch",
    classes: ["9 A", "9 B", "10 A", "11 B", "12 A", "12 B"],
    assignedHours: 38,
  },
];
