export type StudentMockType = {
  usn: string;
  id: string;
  name: string;
  class: number;
  section: "A" | "B" | "C" | "D";
  yearOfAdmission: number;
  phone: string;
};

export const studentsMock: StudentMockType[] = [
  {
    id: "stu001",
    usn: "USN001",
    name: "Aarav Sharma",
    class: 10,
    section: "A",
    yearOfAdmission: 2022,
    phone: "+91 9876543210",
  },
  {
    id: "stu002",
    usn: "USN002",
    name: "Diya Patel",
    class: 9,
    section: "B",
    yearOfAdmission: 2023,
    phone: "+91 9123456780",
  },
  {
    id: "stu003",
    usn: "USN003",
    name: "Rohan Mehta",
    class: 8,
    section: "C",
    yearOfAdmission: 2021,
    phone: "+91 9988776655",
  },
  {
    id: "stu004",
    usn: "USN004",
    name: "Saanvi Reddy",
    class: 10,
    section: "D",
    yearOfAdmission: 2024,
    phone: "+91 9090909090",
  },
  {
    id: "stu005",
    usn: "USN005",
    name: "Kabir Nair",
    class: 9,
    section: "A",
    yearOfAdmission: 2025,
    phone: "+91 9700012345",
  },
  {
    id: "stu006",
    usn: "USN006",
    name: "Mira Kapoor",
    class: 8,
    section: "B",
    yearOfAdmission: 2022,
    phone: "+91 9812345678",
  },
  {
    id: "stu007",
    usn: "USN007",
    name: "Ishaan Verma",
    class: 10,
    section: "C",
    yearOfAdmission: 2023,
    phone: "+91 9345678901",
  },
  {
    id: "stu008",
    usn: "USN008",
    name: "Anaya Singh",
    class: 9,
    section: "D",
    yearOfAdmission: 2021,
    phone: "+91 9898989898",
  },
  {
    id: "stu009",
    usn: "USN009",
    name: "Vivaan Gupta",
    class: 8,
    section: "A",
    yearOfAdmission: 2024,
    phone: "+91 9012345678",
  },
  {
    id: "stu010",
    usn: "USN010",
    name: "Ritika Joshi",
    class: 10,
    section: "B",
    yearOfAdmission: 2025,
    phone: "+91 9811198111",
  },
];
