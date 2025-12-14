import { PAGE_ROUTES } from "@/config/routes";
import { SuspenseWrap } from "@core/ui";
import { lazy } from "react";
import { redirect } from "react-router-dom";
import { AdminBaseLayout } from "./layout";

const LoginPage = lazy(() => import("./pages/login"));
const DashboardLayout = lazy(() => import("./pages/dashboard/layout"));

const StudentsView = lazy(
  () => import("./pages/dashboard/students/view-students")
);
const StudentsCreate = lazy(
  () => import("./pages/dashboard/students/create-student")
);

const ClassesView = lazy(
  () => import("./pages/dashboard/classes/view-classes")
);

const ClassesCreate = lazy(
  () => import("./pages/dashboard/classes/create-classes")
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
          loader: () => redirect(PAGE_ROUTES.ADMIN.STUDENTS),
        },
        {
          path: "students",
          element: SuspenseWrap(StudentsView, false),
        },
        {
          path: "students/add",
          element: SuspenseWrap(StudentsCreate, false),
        },
        {
          path: "classes",
          element: SuspenseWrap(ClassesView, false),
        },
        {
          path: "classes/add",
          element: SuspenseWrap(ClassesCreate, false),
        },
      ],
    },
  ],
};

export default adminsRouter;
