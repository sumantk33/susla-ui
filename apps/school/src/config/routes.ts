export const PAGE_ROUTES = {
  LANDING: "/",
  TERMS_AND_CONDITIONS: "/terms-and-conditions",
  PRIVACY_POLICY: '/privacy-policy',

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

    HOMEWORK: "/teacher/dashboard/homework",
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
    TEACHERS_UPDATE: (id: string) => `/admin/dashboard/teachers/update/${id}`,

    SUBJECTS: "/admin/dashboard/subjects",
    SUBJECTS_CREATE: "/admin/dashboard/subjects/create",

    CORE_SUBJECTS: "/admin/dashboard/core-subjects",
    CORE_SUBJECTS_CREATE: "/admin/dashboard/core-subjects/create",

    ACADEMIC_YEAR: "/admin/dashboard/academic-year",
    ACADEMIC_YEAR_CREATE: "/admin/dashboard/academic-year/create",

    EVENTS: "/admin/dashboard/events",
    EVENT_TYPES: "/admin/dashboard/events/event-types",

    SETTINGS: "/admin/dashboard/settings",
    SETTINGS_DEFAULT_PASSWORD: "/admin/dashboard/settings/default-password",

    EXAMS: "/admin/dashboard/exams",
  },
} as const;
