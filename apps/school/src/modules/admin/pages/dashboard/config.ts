import { PAGE_ROUTES } from "@/config/routes";
import {
  BookOpen,
  Calendar,
  FolderDown,
  Megaphone,
  NotebookPen,
  School,
  Users,
} from "lucide-react";

const adminSidebarConfig = {
  academics: [
    {
      title: "Students",
      url: PAGE_ROUTES.ADMIN.STUDENTS,
      icon: Users,
      items: [
        {
          title: "View students",
          url: PAGE_ROUTES.ADMIN.STUDENTS,
        },
        {
          title: "Add student",
          url: PAGE_ROUTES.ADMIN.STUDENTS_ADD,
        },
      ],
    },
    {
      title: "Classes",
      url: PAGE_ROUTES.ADMIN.CLASSES,
      icon: School,
      items: [
        {
          title: "View classes",
          url: PAGE_ROUTES.ADMIN.CLASSES,
        },
        {
          title: "Create class",
          url: PAGE_ROUTES.ADMIN.CLASSES_ADD,
        },
      ],
    },
    {
      title: "Teachers",
      url: PAGE_ROUTES.ADMIN.TEACHERS,
      icon: School,
      items: [
        {
          title: "View teachers",
          url: PAGE_ROUTES.ADMIN.TEACHERS,
        },
        {
          title: "Add teacher",
          url: PAGE_ROUTES.ADMIN.TEACHERS_ADD,
        },
      ],
    },
    {
      title: "Subjects",
      url: "#",
      icon: NotebookPen,
      items: [
        {
          title: "View subjects",
          url: "#",
        },
        {
          title: "Add subjects",
          url: "#",
        },
      ],
    },
    {
      title: "Core Subjects",
      url: PAGE_ROUTES.ADMIN.CORE_SUBJECTS,
      icon: BookOpen,
    },
  ],
  office: [
    {
      title: "Academic Year",
      url: PAGE_ROUTES.ADMIN.ACADEMIC_YEAR,
      icon: Calendar,
    },
    {
      title: "Announcements",
      url: "#",
      icon: Megaphone,
      items: [
        {
          title: "View Announcements",
          url: "#",
        },
        {
          title: "Add Announcements",
          url: "#",
        },
      ],
    },
    {
      title: "Export",
      url: "#",
      icon: FolderDown,
      items: [
        {
          title: "Export students list",
          url: "#",
        },
        {
          title: "Export classes list",
          url: "#",
        },
        {
          title: "Export subjects list",
          url: "#",
        },
      ],
    },
  ],
  user: {
    name: "Susheel Kumar Binga",
    email: "susheel@keboards.com",
    avatar: "/avatars/shadcn.jpg",
  },
};

const USER_TYPES = {
  STUDENT: "student",
};

export { adminSidebarConfig, USER_TYPES };
