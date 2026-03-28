import { PAGE_ROUTES } from "@/config/routes";
import {
  BookOpen,
  Calendar,
  CalendarCog,
  FolderDown,
  GraduationCap,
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
    },
    {
      title: "Classes",
      url: PAGE_ROUTES.ADMIN.CLASSES,
      icon: School,
    },
    {
      title: "Teachers",
      url: PAGE_ROUTES.ADMIN.TEACHERS,
      icon: GraduationCap,
    },
    {
      title: "Subjects",
      url: PAGE_ROUTES.ADMIN.SUBJECTS,
      icon: NotebookPen,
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
      title: "Events",
      url: PAGE_ROUTES.ADMIN.EVENTS,
      icon: CalendarCog,
      items: [
        {
          title: "Event Types",
          url: PAGE_ROUTES.ADMIN.EVENT_TYPES,
        },
      ],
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
