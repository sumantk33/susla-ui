import { PAGE_ROUTES } from "@/config/routes";
import { SuspenseWrap } from "@core/ui";
import { lazy } from "react";
import { redirect } from "react-router-dom";
import { AdminBaseLayout } from "./layout";

const LoginPage = lazy(() => import("./pages/login"));
const DashboardLayoutWithAuth = lazy(() => import("./pages/dashboard"));

const StudentsView = lazy(
  () => import("./pages/dashboard/students/view-students"),
);
const StudentsCreate = lazy(
  () => import("./pages/dashboard/students/create-student"),
);

const ClassesView = lazy(
  () => import("./pages/dashboard/classes/view-classes"),
);

const ClassesCreate = lazy(
  () => import("./pages/dashboard/classes/create-classes"),
);

const TeachersView = lazy(
  () => import("./pages/dashboard/teachers/view-teachers"),
);

const TeachersCreate = lazy(
  () => import("./pages/dashboard/teachers/create-teachers"),
);

const TeachersUpdate = lazy(
  () => import("./pages/dashboard/teachers/update-teachers"),
);

const CoreSubjects = lazy(
  () => import("./pages/dashboard/core-subjects/view-core-subjects"),
);

const CoreSubjectsCreate = lazy(
  () => import("./pages/dashboard/core-subjects/create-core-subject"),
);

const SubjectsView = lazy(
  () => import("./pages/dashboard/subjects/view-subjects"),
);

const SubjectsCreate = lazy(
  () => import("./pages/dashboard/subjects/create-subject"),
);

const AcademicYear = lazy(
  () => import("./pages/dashboard/academic-year/view-academic-years"),
);

const AcademicYearCreate = lazy(
  () => import("./pages/dashboard/academic-year/create-academic-year"),
);

const Exams = lazy(() => import("./pages/dashboard/exams"));

const EventTypes = lazy(
  () => import("./pages/dashboard/events/view-event-types"),
);

const Settings = lazy(() => import("./pages/dashboard/settings"));

const DefaultPassword = lazy(
  () => import("./pages/dashboard/settings/default-password"),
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
      element: SuspenseWrap(DashboardLayoutWithAuth, true),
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
        {
          path: "teachers",
          element: SuspenseWrap(TeachersView, false),
        },
        {
          path: "teachers/add",
          element: SuspenseWrap(TeachersCreate, false),
        },
        {
          path: "teachers/update/",
          loader: () => redirect(PAGE_ROUTES.ADMIN.TEACHERS),
        },
        {
          path: "teachers/update/:id",
          element: SuspenseWrap(TeachersUpdate, false),
        },
        {
          path: "core-subjects",
          element: SuspenseWrap(CoreSubjects, false),
        },
        {
          path: "core-subjects/create",
          element: SuspenseWrap(CoreSubjectsCreate, false),
        },
        {
          path: "subjects",
          element: SuspenseWrap(SubjectsView, false),
        },
        {
          path: "subjects/create",
          element: SuspenseWrap(SubjectsCreate, false),
        },
        {
          path: "academic-year",
          element: SuspenseWrap(AcademicYear, false),
        },
        {
          path: "academic-year/create",
          element: SuspenseWrap(AcademicYearCreate, false),
        },
        {
          path: "events/event-types",
          element: SuspenseWrap(EventTypes, false),
        },
        {
          path: "exams",
          element: SuspenseWrap(Exams, false),
        },
        {
          path: "settings",
          element: SuspenseWrap(Settings, false),
          children: [
            {
              index: true,
              loader: () =>
                redirect(PAGE_ROUTES.ADMIN.SETTINGS_DEFAULT_PASSWORD),
            },
            {
              path: "default-password",
              element: SuspenseWrap(DefaultPassword, false),
            },
          ],
        },
      ],
    },
  ],
};

export default adminsRouter;
