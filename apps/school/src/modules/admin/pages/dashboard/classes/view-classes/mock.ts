export type ClassMockType = {
  id: string;
  class: number; // 1 to 10
  section: "A" | "B" | "C" | "D";
  classTeacherName?: string; // can be empty
};

export const classesMock: ClassMockType[] = [
  {
    id: "cls001",
    class: 1,
    section: "A",
    classTeacherName: "Sunita Rao",
  },
  {
    id: "cls002",
    class: 1,
    section: "B",
    classTeacherName: "",
  },
  {
    id: "cls003",
    class: 2,
    section: "A",
    classTeacherName: "Amit Kulkarni",
  },
  {
    id: "cls004",
    class: 3,
    section: "C",
    classTeacherName: "Neha Malhotra",
  },
  {
    id: "cls005",
    class: 4,
    section: "D",
    classTeacherName: "",
  },
  {
    id: "cls006",
    class: 5,
    section: "A",
    classTeacherName: "Rajesh Iyer",
  },
  {
    id: "cls007",
    class: 6,
    section: "B",
    classTeacherName: "Pooja Deshpande",
  },
  {
    id: "cls008",
    class: 7,
    section: "C",
    classTeacherName: "",
  },
  {
    id: "cls009",
    class: 8,
    section: "D",
    classTeacherName: "Suresh Chandra",
  },
  {
    id: "cls010",
    class: 9,
    section: "A",
    classTeacherName: "Kavita Menon",
  },
  {
    id: "cls011",
    class: 10,
    section: "B",
    classTeacherName: "",
  },
];
