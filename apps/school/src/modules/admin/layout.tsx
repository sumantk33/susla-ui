import { API_BASE_URL } from "@/config/api-routes";
import { PAGE_ROUTES } from "@/config/routes";
import { APIProvider } from "@core/ui";
import { Outlet } from "react-router-dom";

export const AdminBaseLayout = () => {
  return (
    <APIProvider
      redirectPath={PAGE_ROUTES.ADMIN.LOGIN}
      tokenKey="admin_token"
      baseURL={API_BASE_URL}
    >
      <title>Admin | Susla</title>
      <meta name="author" content="Susla" />
      <meta name="keywords" content={"Susla, Admin's Dashboard"} />
      <Outlet />
    </APIProvider>
  );
};
