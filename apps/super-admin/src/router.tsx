import { BaseLayout, NotFoundPage, SuspenseWrap } from "@core/ui";
import { createBrowserRouter, redirect } from "react-router-dom";
import { lazy } from "react";
import { PAGE_ROUTES } from "./config/routes";

const LoginPage = lazy(() => import("./pages/login"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <BaseLayout />,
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
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);

export default router;
