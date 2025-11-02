import { Outlet } from "react-router-dom";

export const BaseLayout = () => {
  return (
    <main className="h-screen">
      <Outlet />
    </main>
  );
};
