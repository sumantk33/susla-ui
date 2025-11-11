import { BaseLayout, NotFoundPage, SuspenseWrap } from "@core/ui";
import { createBrowserRouter } from "react-router-dom";
import { lazy } from "react";
import studentsRouter from "./modules/student/router";
import teachersRouter from "./modules/teacher/router";

const HomePage = lazy(() => import("./pages/home"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <BaseLayout />,
    children: [
      {
        index: true,
        element: SuspenseWrap(HomePage, true),
      },

      studentsRouter, // Students routes
      teachersRouter, // Teachers routes

      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);

export default router;
