import { BaseLayout, SuspenseWrap } from "@core/ui";
import { createBrowserRouter } from "react-router-dom";
import { lazy } from "react";

const HomePage = lazy(() => import("./pages/home"));
const LoginPage = lazy(() => import("./pages/login"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <BaseLayout />,
    children: [
      {
        index: true,
        element: SuspenseWrap(HomePage, true),
      },
      {
        path: "login",
        element: SuspenseWrap(LoginPage, true),
      },
    ],
  },
]);

export default router;
