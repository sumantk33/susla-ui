import { API_ROUTES } from "@/config/api-routes";
import type { UserDetailsType } from "@/types/generic";
import { useApi } from "@core/ui";
import { createContext, useEffect, type ReactNode } from "react";

interface DashboardContextProps {
  orgName: string;
  user: UserDetailsType | null;
}

const DashboardContext = createContext<DashboardContextProps>({
  orgName: "",
  user: null,
});

function DashboardProvider({ children }: { children: ReactNode }) {
  const { apiCall: getUserMe, data: userMe } = useApi<UserDetailsType>({
    url: API_ROUTES.AUTH.USER_ME.url(),
  });

  useEffect(() => {
    getUserMe();
  }, [getUserMe]);

  return (
    <DashboardContext
      value={{ orgName: userMe?.schema_name ?? "", user: userMe }}
    >
      {children}
    </DashboardContext>
  );
}

export { DashboardProvider, DashboardContext };
