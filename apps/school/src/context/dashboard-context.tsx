import { createContext, type ReactNode } from "react";

interface DashboardContextProps {
  orgName: string;
}

interface DashboardContextPropsType extends DashboardContextProps {
  children: ReactNode;
}

const DashboardContext = createContext<DashboardContextProps>({
  orgName: "cpps",
});

function DashboardProvider({ orgName, children }: DashboardContextPropsType) {
  return <DashboardContext value={{ orgName }}>{children}</DashboardContext>;
}

export { DashboardProvider, DashboardContext };
