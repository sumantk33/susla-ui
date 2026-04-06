import { useContext } from "react";
import { DashboardContext } from "@/context/dashboard-context";

const useDashboard = () => {
  const dashboardContext = useContext(DashboardContext);

  if (dashboardContext === undefined) {
    throw new Error(
      "useDashboard must be used within an dashboardContextProvider",
    );
  }

  return dashboardContext;
};

export { useDashboard };
