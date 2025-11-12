import { ErrorBoundary } from "@/HOC";
import { Outlet } from "react-router-dom";

export const BaseLayout = () => {
  return (
    <ErrorBoundary>
      <main className="h-screen">
        <Outlet />
      </main>
    </ErrorBoundary>
  );
};
