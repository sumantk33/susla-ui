// import { useState, useEffect } from "react";
// import { useSearchParams } from "react-router-dom";
import {
  Card,
  CardDescription,
  CardTitle,
  // SelectValue,
  // Select,
  // SelectTrigger,
  // SelectContent,
  // SelectItem,
  // Label,
  // Button,
  // If,
  // Typography,
} from "@core/ui";
// import { classesMock } from "@/modules/admin/pages/dashboard/classes/view-classes/mock";
// import { studentsMock, type StudentMockType } from "./mock";
// import AttendanceUpdate from "./attendance-update";
// import { TEACHER_QUERY_PARAM_KEYS } from "../../../constants";

// const classes = Array.from(
//   new Map(
//     classesMock.map((_class) => [
//       _class.class,
//       {
//         name: String(_class.class),
//       },
//     ])
//   ).values()
// );

// const sections = Array.from(
//   new Map(
//     classesMock.map((_class) => [
//       _class.section,
//       {
//         name: String(_class.section),
//       },
//     ])
//   ).values()
// );

// const LabelSelect = ({
//   label,
//   id,
//   children,
// }: {
//   label: string;
//   id: string;
//   children: React.ReactNode;
// }) => {
//   return (
//     <div className="flex items-center space-x-2">
//       <Label htmlFor={id}>{label}</Label>
//       {children}
//     </div>
//   );
// };

// const AddAttendance = () => {
//   const [searchParams, setSearchParams] = useSearchParams();
//   const classFromUrl = searchParams.get(TEACHER_QUERY_PARAM_KEYS.CLASS);
//   const sectionFromUrl = searchParams.get(TEACHER_QUERY_PARAM_KEYS.SECTION);

//   const [selectedClass, setSelectedClass] = useState<string>(
//     classFromUrl || classes[0].name
//   );
//   const [selectedSection, setSelectedSection] = useState<string>(
//     sectionFromUrl || sections[0].name
//   );
//   const [students, setStudents] = useState<StudentMockType[]>([]);

//   const handleClassChange = (_class: string) => {
//     setSelectedClass(_class);
//     if (classFromUrl) {
//       setSearchParams((searchParams) => {
//         searchParams.set(TEACHER_QUERY_PARAM_KEYS.CLASS, _class);

//         return searchParams;
//       });
//     }
//   };

//   const handleSectionChange = (_section: string) => {
//     setSelectedSection(_section);
//     if (sectionFromUrl) {
//       setSearchParams((searchParams) => {
//         searchParams.set(TEACHER_QUERY_PARAM_KEYS.SECTION, _section);
//         return searchParams;
//       });
//     }
//   };

//   useEffect(() => {
//     if (classFromUrl) {
//       setSelectedClass(classFromUrl);
//     }
//     if (sectionFromUrl) {
//       setSelectedSection(sectionFromUrl);
//     }
//   }, [classFromUrl, sectionFromUrl]);

//   const handleClassLoad = () => {
//     setStudents(studentsMock);
//   };

//   return (
//     <Card>
//       <CardTitle>Add Attendance</CardTitle>
//       <CardDescription>Add attendance for a class</CardDescription>

//       <div className="flex gap-6 my-4">
//         <LabelSelect id="class" label="Class: ">
//           <Select value={selectedClass} onValueChange={handleClassChange}>
//             <SelectTrigger id="class" className="h-8 w-fit">
//               <SelectValue placeholder={selectedClass} />
//             </SelectTrigger>
//             <SelectContent side="top">
//               {classes.map((_class) => (
//                 <SelectItem key={_class.name} value={_class.name}>
//                   {_class.name}
//                 </SelectItem>
//               ))}
//             </SelectContent>
//           </Select>
//         </LabelSelect>

//         <LabelSelect id="section" label="Section: ">
//           <Select value={selectedSection} onValueChange={handleSectionChange}>
//             <SelectTrigger id="section" className="h-8 w-fit">
//               <SelectValue placeholder={selectedSection} />
//             </SelectTrigger>
//             <SelectContent side="top">
//               {sections.map((_section) => (
//                 <SelectItem key={_section.name} value={_section.name}>
//                   {_section.name}
//                 </SelectItem>
//               ))}
//             </SelectContent>
//           </Select>
//         </LabelSelect>

//         <Button onClick={handleClassLoad}>Select Class</Button>
//       </div>

//       <If test={students.length > 0}>
//         <Typography.small className="mb-2">
//           Adding / Updating attendance for the class of {selectedClass}{" "}
//           {selectedSection}
//         </Typography.small>
//         <AttendanceUpdate students={students} />
//       </If>
//     </Card>
//   );
// };

const AddAttendance = () => {
  return (
    <Card>
      <CardTitle>Add Attendance</CardTitle>
      <CardDescription>Add attendance for a class</CardDescription>
    </Card>
  );
};

export default AddAttendance;
