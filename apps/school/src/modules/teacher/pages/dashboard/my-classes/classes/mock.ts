export const classesData = [
  {
    grade: "10th Grade",
    gradeLevel: 10,
    classes: [
      {
        id: 1,
        name: "Mathematics - Section A",
        code: "10-A-MATH",
        section: "A",
        students: 35,
        subject: "Mathematics",
        color: "bg-blue-50 border-blue-300",
        textColor: "text-blue-700",
      },
      {
        id: 2,
        name: "Mathematics - Section B",
        code: "10-B-MATH",
        section: "B",
        students: 38,
        subject: "Mathematics",
        color: "bg-blue-50 border-blue-300",
        textColor: "text-blue-700",
      },
      {
        id: 3,
        name: "Science - Section A",
        code: "10-A-SCI",
        section: "A",
        students: 35,
        subject: "Science",
        color: "bg-orange-50 border-orange-300",
        textColor: "text-orange-700",
      },
      {
        id: 4,
        name: "English - Section B",
        code: "10-B-ENG",
        section: "B",
        students: 38,
        subject: "English",
        color: "bg-green-50 border-green-300",
        textColor: "text-green-700",
      },
    ],
  },
  {
    grade: "9th Grade",
    gradeLevel: 9,
    classes: [
      {
        id: 5,
        name: "Mathematics - Section A",
        code: "9-A-MATH",
        section: "A",
        students: 32,
        subject: "Mathematics",
        color: "bg-blue-50 border-blue-300",
        textColor: "text-blue-700",
      },
      {
        id: 6,
        name: "Mathematics - Section B",
        code: "9-B-MATH",
        section: "B",
        students: 34,
        subject: "Mathematics",
        color: "bg-blue-50 border-blue-300",
        textColor: "text-blue-700",
      },
      {
        id: 7,
        name: "Science - Section A",
        code: "9-A-SCI",
        section: "A",
        students: 32,
        subject: "Science",
        color: "bg-orange-50 border-orange-300",
        textColor: "text-orange-700",
      },
      {
        id: 8,
        name: "Hindi - Section B",
        code: "9-B-HIN",
        section: "B",
        students: 34,
        subject: "Hindi",
        color: "bg-purple-50 border-purple-300",
        textColor: "text-purple-700",
      },
    ],
  },
  {
    grade: "8th Grade",
    gradeLevel: 8,
    classes: [
      {
        id: 9,
        name: "Mathematics - Section A",
        code: "8-A-MATH",
        section: "A",
        students: 30,
        subject: "Mathematics",
        color: "bg-blue-50 border-blue-300",
        textColor: "text-blue-700",
      },
      {
        id: 10,
        name: "English - Section A",
        code: "8-A-ENG",
        section: "A",
        students: 30,
        subject: "English",
        color: "bg-green-50 border-green-300",
        textColor: "text-green-700",
      },
      {
        id: 11,
        name: "Science - Section A",
        code: "8-A-SCI",
        section: "A",
        students: 30,
        subject: "Science",
        color: "bg-orange-50 border-orange-300",
        textColor: "text-orange-700",
      },
    ],
  },
];

export const allClasses = classesData.flatMap((gradeGroup) =>
  gradeGroup.classes.map((classItem) => ({
    ...classItem,
    gradeLevel: gradeGroup.gradeLevel,
  }))
);

export type StudentMockType = {
  usn: string;
  name: string;
};

export const studentsMock: StudentMockType[] = [
  {
    usn: "USN001",
    name: "Aarav Sharma",
  },
  {
    usn: "USN002",
    name: "Diya Patel",
  },
  {
    usn: "USN003",
    name: "Rohan Mehta",
  },
  {
    usn: "USN004",
    name: "Saanvi Reddy",
  },
  {
    usn: "USN005",
    name: "Kabir Nair",
  },
  {
    usn: "USN006",
    name: "Mira Kapoor",
  },
  {
    usn: "USN007",
    name: "Ishaan Verma",
  },
  {
    usn: "USN008",
    name: "Anaya Singh",
  },
  {
    usn: "USN009",
    name: "Vivaan Gupta",
  },
  {
    usn: "USN010",
    name: "Ritika Joshi",
  },
  {
    usn: "USN011",
    name: "Arjun Kumar",
  },
  {
    usn: "USN012",
    name: "Pooja Desai",
  },
  {
    usn: "USN013",
    name: "Aditya Rao",
  },
  {
    usn: "USN014",
    name: "Kavya Iyer",
  },
  {
    usn: "USN015",
    name: "Rahul Malhotra",
  },
  {
    usn: "USN016",
    name: "Sneha Agarwal",
  },
  {
    usn: "USN017",
    name: "Vikram Chaturvedi",
  },
  {
    usn: "USN018",
    name: "Anjali Menon",
  },
  {
    usn: "USN019",
    name: "Karan Shah",
  },
  {
    usn: "USN020",
    name: "Meera Nambiar",
  },
  {
    usn: "USN021",
    name: "Rishi Bhatia",
  },
  {
    usn: "USN022",
    name: "Shreya Pillai",
  },
  {
    usn: "USN023",
    name: "Devansh Jain",
  },
  {
    usn: "USN024",
    name: "Nisha Krishnan",
  },
  {
    usn: "USN025",
    name: "Yash Tiwari",
  },
  {
    usn: "USN026",
    name: "Aanya Nair",
  },
  {
    usn: "USN027",
    name: "Harsh Varma",
  },
  {
    usn: "USN028",
    name: "Ishaani Reddy",
  },
  {
    usn: "USN029",
    name: "Manav Deshmukh",
  },
  {
    usn: "USN030",
    name: "Tara Subramanian",
  },
  {
    usn: "USN031",
    name: "Neel Banerjee",
  },
  {
    usn: "USN032",
    name: "Zara Fernandes",
  },
  {
    usn: "USN033",
    name: "Rohan Pillai",
  },
  {
    usn: "USN034",
    name: "Aadhya Iyer",
  },
  {
    usn: "USN035",
    name: "Siddharth Menon",
  },
  {
    usn: "USN036",
    name: "Ishita Nambiar",
  },
  {
    usn: "USN037",
    name: "Arnav Choudhury",
  },
  {
    usn: "USN038",
    name: "Saanvi Krishnan",
  },
];
