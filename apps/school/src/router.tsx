import { NotFoundPage, SuspenseWrap } from "@core/ui";
import { createBrowserRouter } from "react-router-dom";
import { lazy } from "react";
import studentsRouter from "./modules/student/router";
import teachersRouter from "./modules/teacher/router";
import adminsRouter from "./modules/admin/router";
import SchoolBaseLayout from "./layouts/school-base-layout";

const HomePage = lazy(() => import("./pages/home"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <SchoolBaseLayout />,
    children: [
      {
        index: true,
        element: SuspenseWrap(HomePage, true),
      },

      studentsRouter, // Student's routes
      teachersRouter, // Teacher's routes
      adminsRouter, // Admin's routes

      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);

export default router;
