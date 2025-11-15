import { PAGE_ROUTES } from "@/config/routes";
import { SuspenseWrap } from "@core/ui";
import { lazy } from "react";
import { redirect } from "react-router-dom";
import { AdminBaseLayout } from "./layout";

const LoginPage = lazy(() => import("./pages/login"));

const adminsRouter = {
  path: "/admin",
  element: <AdminBaseLayout />,
  children: [
    {
      index: true,
      loader: () => redirect(PAGE_ROUTES.ADMIN_LOGIN),
    },
    {
      path: "login",
      element: SuspenseWrap(LoginPage, true),
    },
  ],
};

export default adminsRouter;
