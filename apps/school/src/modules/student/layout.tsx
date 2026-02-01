import { PAGE_ROUTES } from "@/config/routes";
import { APIProvider } from "@core/ui";
import { Outlet } from "react-router-dom";

export const StudentBaseLayout = () => {
  return (
    <APIProvider
      redirectPath={PAGE_ROUTES.STUDENT.LOGIN}
      tokenKey="token"
      baseURL={import.meta.env.DEV ? "" : "http://18.61.83.203"}
    >
      <title>Student | Susla</title>
      <meta name="author" content="Susla" />
      <meta name="keywords" content={"Susla, Student's Dashboard"} />
      <Outlet />
    </APIProvider>
  );
};
