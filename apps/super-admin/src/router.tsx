import { NotFoundPage, SuspenseWrap } from "@core/ui";
import { createBrowserRouter, redirect } from "react-router-dom";
import { lazy } from "react";
import { PAGE_ROUTES } from "./config/routes";

const SuperAdminBaseLayoutPage = lazy(() => import("./pages/base-layout"));
const LoginPage = lazy(() => import("./pages/login"));
const DashboardLayout = lazy(() => import("./modules/dashboard/layout"));
const OrgViewPage = lazy(() => import("./modules/dashboard/org/view-org"));
const OrgCreatePage = lazy(() => import("./modules/dashboard/org/create-org"));
const AdminCreatePage = lazy(
  () => import("./modules/dashboard/admin/create-admin"),
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <SuperAdminBaseLayoutPage />,
    children: [
      {
        index: true,
        loader: () => redirect(PAGE_ROUTES.LOGIN),
      },

      {
        path: "/login",
        element: SuspenseWrap(LoginPage, false),
      },

      {
        path: "/dashboard",
        element: <DashboardLayout />,
        children: [
          {
            path: "org",
            element: SuspenseWrap(OrgViewPage, false),
          },
          {
            path: "org/add",
            element: SuspenseWrap(OrgCreatePage, false),
          },
          {
            path: "admin/add",
            element: SuspenseWrap(AdminCreatePage, false),
          },
        ],
      },

      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);

export default router;
