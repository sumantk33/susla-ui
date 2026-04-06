import { PAGE_ROUTES } from "@/config/routes";
import { SuspenseWrap } from "@core/ui";
import { lazy } from "react";
import { redirect } from "react-router-dom";
import { TeacherBaseLayout } from "./layout";

const LoginPage = lazy(() => import("./pages/login"));
const TeacherDashboardLayout = lazy(() => import("./pages/dashboard/layout"));

const TeacherDashboardLanding = lazy(() => import("./pages/dashboard/landing"));

const TimeTable = lazy(() => import("./pages/dashboard/timetable"));
const Classes = lazy(() => import("./pages/dashboard/my-classes/classes"));

const Attendance = lazy(
  () => import("./pages/dashboard/my-classes/attendance"),
);
const AddAttendance = lazy(
  () => import("./pages/dashboard/my-classes/attendance/add-attendance"),
);

const Homework = lazy(() => import("./pages/dashboard/my-classes/homework"));

const teachersRouter = {
  path: "/teacher",
  element: <TeacherBaseLayout />,
  children: [
    {
      index: true,
      loader: () => redirect(PAGE_ROUTES.TEACHER.LOGIN),
    },
    {
      path: "login",
      element: SuspenseWrap(LoginPage, true),
    },
    {
      path: "dashboard",
      element: SuspenseWrap(TeacherDashboardLayout, true),
      children: [
        {
          index: true,
          element: SuspenseWrap(TeacherDashboardLanding, false),
        },
        {
          path: "timetable",
          element: SuspenseWrap(TimeTable, false),
        },
        {
          path: "classes",
          element: SuspenseWrap(Classes, false),
        },
        {
          path: "attendance",
          element: SuspenseWrap(Attendance, false),
        },
        {
          path: "attendance/add",
          element: SuspenseWrap(AddAttendance, false),
        },
        {
          path: "homework",
          element: SuspenseWrap(Homework, false),
        },
      ],
    },
  ],
};

export default teachersRouter;
