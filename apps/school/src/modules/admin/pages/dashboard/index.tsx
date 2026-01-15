import { withAuth } from "@core/ui";
import AdminDashboardLayout from "./layout";

const DashboardLayoutWithAuth = withAuth(AdminDashboardLayout);

export default DashboardLayoutWithAuth;
