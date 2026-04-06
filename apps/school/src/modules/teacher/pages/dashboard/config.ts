import { PAGE_ROUTES } from "@/config/routes";
import { Calendar, CalendarDays, LayoutDashboard, NotebookPen, Users } from "lucide-react";

const teacherSidebarConfig = {
  dashboard: [
    {
      title: "Dashboard",
      url: PAGE_ROUTES.TEACHER.DASHBOARD,
      icon: LayoutDashboard,
    },
    {
      title: "My Timetable",
      url: PAGE_ROUTES.TEACHER.TIMETABLE,
      icon: CalendarDays,
    },
  ],
  myClasses: [
    {
      title: "Classes",
      url: PAGE_ROUTES.TEACHER.CLASSES,
      icon: Users,
    },
    {
      title: "Attendance",
      url: PAGE_ROUTES.TEACHER.ATTENDANCE,
      icon: Calendar,
      items: [
        {
          title: "View Attendance",
          url: PAGE_ROUTES.TEACHER.ATTENDANCE,
        },
        {
          title: "Add Attendance",
          url: PAGE_ROUTES.TEACHER.ATTENDANCE_ADD,
        },
      ],
    },
    {
      title: "Homework",
      url: PAGE_ROUTES.TEACHER.HOMEWORK,
      icon: NotebookPen,
    },
  ],
  //       title: "Students",
  //       url: PAGE_ROUTES.ADMIN.STUDENTS,
  //       icon: Users,
  //       items: [
  //         {
  //           title: "View students",
  //           url: PAGE_ROUTES.ADMIN.STUDENTS,
  //         },
  //         {
  //           title: "Add student",
  //           url: PAGE_ROUTES.ADMIN.STUDENTS_ADD,
  //         },
  //       ],
  //     },
  //     {
  //       title: "Classes",
  //       url: PAGE_ROUTES.ADMIN.CLASSES,
  //       icon: School,
  //       items: [
  //         {
  //           title: "View classes",
  //           url: PAGE_ROUTES.ADMIN.CLASSES,
  //         },
  //         {
  //           title: "Create class",
  //           url: PAGE_ROUTES.ADMIN.CLASSES_ADD,
  //         },
  //       ],
  //     },
  //     {
  //       title: "Teachers",
  //       url: PAGE_ROUTES.ADMIN.TEACHERS,
  //       icon: School,
  //       items: [
  //         {
  //           title: "View teachers",
  //           url: PAGE_ROUTES.ADMIN.TEACHERS,
  //         },
  //         {
  //           title: "Add teacher",
  //           url: PAGE_ROUTES.ADMIN.TEACHERS_ADD,
  //         },
  //       ],
  //     },
  //     {
  //       title: "Subjects",
  //       url: "#",
  //       icon: NotebookPen,
  //       items: [
  //         {
  //           title: "View subjects",
  //           url: "#",
  //         },
  //         {
  //           title: "Add subjects",
  //           url: "#",
  //         },
  //       ],
  //     },
  //   ],
  //   office: [
  //     {
  //       title: "Announcements",
  //       url: "#",
  //       icon: Megaphone,
  //       items: [
  //         {
  //           title: "View Announcements",
  //           url: "#",
  //         },
  //         {
  //           title: "Add Announcements",
  //           url: "#",
  //         },
  //       ],
  //     },
  //     {
  //       title: "Export",
  //       url: "#",
  //       icon: FolderDown,
  //       items: [
  //         {
  //           title: "Export students list",
  //           url: "#",
  //         },
  //         {
  //           title: "Export classes list",
  //           url: "#",
  //         },
  //         {
  //           title: "Export subjects list",
  //           url: "#",
  //         },
  //       ],
  //     },
  //   ],
  user: {
    name: "Susheel Kumar Binga",
    email: "susheel@keboards.com",
    avatar: "/avatars/shadcn.jpg",
  },
};

export { teacherSidebarConfig };
