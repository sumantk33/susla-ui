export const PAGE_ROUTES = {
  LANDING: "/",

  // Students
  STUDENT: {
    LOGIN: "/student/login",
  },

  // Teachers
  TEACHER: {
    LOGIN: "/teacher/login",
    DASHBOARD: "/teacher/dashboard",
    TIMETABLE: "/teacher/dashboard/timetable",

    CLASSES: "/teacher/dashboard/classes",
    ATTENDANCE: "/teacher/dashboard/attendance",
    ATTENDANCE_ADD: "/teacher/dashboard/attendance/add",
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
