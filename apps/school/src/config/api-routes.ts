import { REQ_TYPES } from "@core/ui";

export const API_BASE_URL = import.meta.env.DEV ? "" : import.meta.env.VITE_API_BASE_URL;

export const API_ROUTES = {
  AUTH: {
    LOGIN: {
      method: REQ_TYPES.POST,
      url: () => "/api/auth/login",
      disableForceLogout: true,
    },
    USER_ME: {
      method: REQ_TYPES.GET,
      url: () => "/api/auth/me",
    }
  },
  CLASSES: {
    GET_CLASSES: {
      url: () => "/api/classes",
      method: REQ_TYPES.GET,
    },
    GET_CLASS_DETAILS: {
      url: (id: string) => `/api/classes/${id}`,
      method: REQ_TYPES.GET,
    },
    CREATE_CLASS: {
      url: () => "/api/classes",
      method: REQ_TYPES.POST,
    },
    UPDATE_CLASS: {
      url: (id: string) => `/api/classes/${id}`,
      method: REQ_TYPES.PUT,
    },
    DELETE_CLASS: {
      url: (id: string) => `/api/classes/${id}`,
      method: REQ_TYPES.DELETE,
    },
  },
  EVENTS: {
    GET_EVENT_TYPES: {
      url: () => "/api/event-types",
      method: REQ_TYPES.GET,
    },
    CREATE_EVENT_TYPE: {
      url: () => "/api/event-types",
      method: REQ_TYPES.POST,
    },
    UPDATE_EVENT_TYPE: {
      url: (id: string) => `/api/event-types/${id}`,
      method: REQ_TYPES.PUT,
    },
    DELETE_EVENT_TYPE: {
      url: (id: string) => `/api/event-types/${id}`,
      method: REQ_TYPES.DELETE,
    },
  },
  ATTENDANCE: {
    GET_STUDENTS_FOR_ATTENDANCE: {
      url: (queryParams: Record<string, string>) =>
        `/api/attendance/students?${new URLSearchParams(queryParams).toString()}`,
      method: REQ_TYPES.GET,
    },
    SUBMIT_ATTENDANCE_BULK: {
      url: () => "/api/attendance/bulk",
      method: REQ_TYPES.POST,
    },
  },
  HOMEWORK: {
    STUDENT_GET_HOMEWORK: {
      url: () => "/api/homework",
      method: REQ_TYPES.GET,
    },
    TEACHER_GET_HOMEWORK: {
      url: () => "/api/homework/my-homework",
      method: REQ_TYPES.GET,
    },
    CREATE_HOMEWORK: {
      url: () => "/api/homework",
      method: REQ_TYPES.POST,
    },
  },
  ADMIN: {
    STUDENTS: {
      GET_STUDENTS: {
        url: (queryParams: Record<string, string>) =>
          `/api/students?${new URLSearchParams(queryParams).toString()}`,
        method: REQ_TYPES.GET,
      },
      CREATE_STUDENT: {
        url: () => "/api/students",
        method: REQ_TYPES.POST,
      },
    },
    ACADEMIC_YEAR: {
      GET_ACADEMIC_YEARS: {
        url: () => "/api/academic-years",
        method: REQ_TYPES.GET,
      },
      GET_ACTIVE_ACADEMIC_YEAR: {
        url: () => "/api/academic-years/active",
        method: REQ_TYPES.GET,
      },
      CREATE_ACADEMIC_YEAR: {
        url: () => "/api/academic-years",
        method: REQ_TYPES.POST,
      },
      MAKE_ACADEMIC_YEAR_ACTIVE: {
        url: (id: string) => `/api/academic-years/${id}/activate`,
        method: REQ_TYPES.POST,
      },
    },
    CORE_SUBJECTS: {
      VIEW_CORE_SUBJECTS: {
        url: () => "/api/core-subjects",
        method: REQ_TYPES.GET,
      },
      CREATE_CORE_SUBJECT: {
        url: () => "/api/core-subjects",
        method: REQ_TYPES.POST,
      },
      UPDATE_CORE_SUBJECT: {
        url: (id: string) => `/api/core-subjects/${id}`,
        method: REQ_TYPES.PUT,
      },
    },
    SUBJECTS: {
      GET_SUBJECTS: {
        url: (queryParams: Record<string, string>) =>
          `/api/subjects?${new URLSearchParams(queryParams).toString()}`,
        method: REQ_TYPES.GET,
      },
      CREATE_SUBJECT: {
        url: () => "/api/subjects",
        method: REQ_TYPES.POST,
      },
      UPDATE_SUBJECT: {
        url: (id: string) => `/api/subjects/${id}`,
        method: REQ_TYPES.PUT,
      },
      DELETE_SUBJECT: {
        url: (id: string) => `/api/subjects/${id}`,
        method: REQ_TYPES.DELETE,
      },
    },
    TEACHERS: {
      GET_TEACHER: {
        url: (id: string) => `/api/teachers/${id}`,
        method: REQ_TYPES.GET,
      },
      GET_TEACHERS: {
        url: (queryParams: Record<string, string>) => `/api/teachers?${new URLSearchParams(queryParams).toString()}`,
        method: REQ_TYPES.GET,
      },
      CREATE_TEACHER: {
        url: () => "/api/teachers",
        method: REQ_TYPES.POST,
      },
      UPDATE_TEACHER: {
        url: (id: string) => `/api/teachers/${id}`,
        method: REQ_TYPES.PUT,
      },
    },
    SETTINGS: {
      GET_DEFAULT_PASSWORD: {
        url: () => "/api/school-settings",
        method: REQ_TYPES.GET,
      },
      UPDATE_DEFAULT_PASSWORD: {
        url: () => "/api/school-settings",
        method: REQ_TYPES.PUT,
      },
    }
  },
  TEACHER: {
    DASHBOARD: {
      url: () => "/api/teachers/dashboard",
      method: REQ_TYPES.GET,
    },
    MY_CLASSES: {
      url: () => "/api/teachers/my-classes",
      method: REQ_TYPES.GET,
    },
    ASSIGNED_CLASSES: {
      url: () => "/api/teachers/assigned-classes",
      method: REQ_TYPES.GET,
    },
    CREATE_HOMEWORK: {
      url: () => "/api/homework",
      method: REQ_TYPES.POST,
    },
  }
};
