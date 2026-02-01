import { PAGE_ROUTES } from "@/config/routes";
import { APIProvider } from "@core/ui";
import { Outlet } from "react-router-dom";

export const TeacherBaseLayout = () => {
  return (
    <APIProvider
      redirectPath={PAGE_ROUTES.TEACHER.LOGIN}
      tokenKey="token"
      baseURL={import.meta.env.DEV ? "" : "http://18.61.83.203"}
    >
      <title>Teacher | Susla</title>
      <meta name="author" content="Susla" />
      <meta name="keywords" content={"Susla, Teacher's Dashboard"} />
      <Outlet />
    </APIProvider>
  );
};
