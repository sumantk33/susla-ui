export const API_BASE_URL = import.meta.env.DEV
  ? ""
  : import.meta.env.VITE_API_BASE_URL;


export const PAGE_ROUTES = {
  LANDING: "/",
  LOGIN: "/login",
  ORG: "/dashboard/org",
  ADD_ORG: "/dashboard/org/add",
  ADMIN: "/dashboard/admin",
  ADD_ADMIN: "/dashboard/admin/add",
} as const;
