import { PAGE_ROUTES } from "@/config/routes";
import { SuspenseWrap } from "@core/ui";
import { lazy } from "react";
import { redirect } from "react-router-dom";
import { AdminBaseLayout } from "./layout";

const LoginPage = lazy(() => import("./pages/login"));
const DashboardLayout = lazy(() => import("./pages/dashboard/layout"));

const StudentsCreate = lazy(
  () => import("./pages/dashboard/students/create-student")
);

const adminsRouter = {
  path: "/admin",
  element: <AdminBaseLayout />,
  children: [
    {
      index: true,
      loader: () => redirect(PAGE_ROUTES.ADMIN.LOGIN),
    },
    {
      path: "login",
      element: SuspenseWrap(LoginPage, true),
    },
    {
      path: "dashboard",
      element: SuspenseWrap(DashboardLayout, true),
      children: [
        {
          index: true,
          loader: () => redirect(PAGE_ROUTES.ADMIN.STUDENTS_ADD),
        },
        {
          path: "students",
          children: [
            {
              index: true,
              loader: () => redirect(PAGE_ROUTES.ADMIN.STUDENTS_ADD),
            },
            {
              path: "add",
              element: SuspenseWrap(StudentsCreate, false),
            },
          ],
        },
      ],
    },
  ],
};

export default adminsRouter;
