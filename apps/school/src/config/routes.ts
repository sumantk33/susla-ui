export const PAGE_ROUTES = {
  LANDING: "/",

  // Students
  STUDENT: {
    LOGIN: "/student/login",
  },

  // Teachers
  TEACHER: {
    LOGIN: "/teacher/login",
  },

  // Admins
  ADMIN: {
    LOGIN: "/admin/login",
    DASHBOARD: "/admin/dashboard",

    STUDENTS: "/admin/dashboard/students",
    STUDENTS_ADD: "/admin/dashboard/students/add",

    CLASSES: "/admin/dashboard/classes",
    CLASSES_ADD: "/admin/dashboard/classes/add",

    TEACHERS: "/admin/dashboard/teachers",
    TEACHERS_ADD: "/admin/dashboard/teachers/add",
  },
} as const;
