import { REQ_TYPES } from "@core/ui";

export const API_ROUTES = {
  AUTH: {
    ADMIN_LOGIN: {
      method: REQ_TYPES.POST,
      url: () => "/api/auth/login",
      disableForceLogout: true,
    },
  },
  ADMIN: {
    STUDENTS: {
      GET_STUDENTS: {
        method: REQ_TYPES.GET,
        url: () => "/api/students",
      },
      CREATE_STUDENT: {
        url: () => "/api/users/students",
        method: REQ_TYPES.POST,
      },
    },
    CLASSES: {
      GET_CLASSES: {
        url: () => "/api/classes",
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
  },
};
