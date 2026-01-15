import { REQ_TYPES } from "@core/ui";

export const API_ROUTES = {
  AUTH: {
    ADMIN_LOGIN: {
      method: REQ_TYPES.POST,
      url: () => "/api/auth/login",
      disableForceLogout: true,
    },
  },
};
