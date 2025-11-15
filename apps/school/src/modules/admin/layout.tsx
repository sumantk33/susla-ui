import { Outlet } from "react-router-dom";

export const AdminBaseLayout = () => {
  return (
    <>
      <title>Admin | Susla</title>
      <meta name="author" content="Susla" />
      <meta name="keywords" content={"Susla, Admin's Dashboard"} />
      <Outlet />
    </>
  );
};
