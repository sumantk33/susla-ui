import { PAGE_ROUTES } from "@/config/routes";
import { SuspenseWrap } from "@core/ui";
import { lazy } from "react";
import { redirect } from "react-router-dom";
import { StudentBaseLayout } from "./layout";

const LoginPage = lazy(() => import("./pages/login"));

const studentsRouter = {
  path: "/student",
  element: <StudentBaseLayout />,
  children: [
    {
      index: true,
      loader: () => redirect(PAGE_ROUTES.STUDENT.LOGIN),
    },
    {
      path: "login",
      element: SuspenseWrap(LoginPage, true),
    },
  ],
};

export default studentsRouter;
