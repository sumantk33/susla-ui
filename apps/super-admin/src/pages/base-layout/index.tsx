import { API_BASE_URL, PAGE_ROUTES } from "@/config/routes";
import { APIProvider, BaseLayout } from "@core/ui";

const SuperAdminBaseLayout = () => {
  return (
    <APIProvider
      redirectPath={PAGE_ROUTES.LOGIN}
      tokenKey="super_token"
      baseURL={API_BASE_URL}
    >
      <title>SuperAdmin | Susla</title>
      <meta name="author" content="Susla" />
      <meta name="keywords" content={"Susla, Super Admin's Dashboard"} />
      <BaseLayout />
    </APIProvider>
  );
};

export default SuperAdminBaseLayout;
