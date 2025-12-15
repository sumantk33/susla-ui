import { PAGE_ROUTES } from "@/config/routes";
import { APIProvider, BaseLayout } from "@core/ui";

import { Outlet } from "react-router-dom";

const SuperAdminBaseLayout = () => {
  return (
    <APIProvider redirectPath={PAGE_ROUTES.LOGIN} tokenKey="token">
      <title>SuperAdmin | Susla</title>
      <meta name="author" content="Susla" />
      <meta name="keywords" content={"Susla, Super Admin's Dashboard"} />
      <BaseLayout />
      <Outlet />
    </APIProvider>
  );
};

export default SuperAdminBaseLayout;
