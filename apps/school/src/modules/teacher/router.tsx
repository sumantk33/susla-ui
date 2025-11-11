import { PAGE_ROUTES } from "@/config/routes";
import { SuspenseWrap } from "@core/ui";
import { lazy } from "react";
import { redirect } from "react-router-dom";

const LoginPage = lazy(() => import("./pages/login"));

const teachersRouter = {
  path: "/teacher",
  children: [
    {
      index: true,
      loader: () => redirect(PAGE_ROUTES.TEACHER_LOGIN),
    },
    {
      path: "login",
      element: SuspenseWrap(LoginPage, true),
    },
  ],
};

export default teachersRouter;
