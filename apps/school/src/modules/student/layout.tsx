import { Outlet } from "react-router-dom";

export const StudentBaseLayout = () => {
  return (
    <>
      <title>Student | Susla</title>
      <meta name="author" content="Susla" />
      <meta name="keywords" content={"Susla, Student's Dashboard"} />
      <Outlet />
    </>
  );
};
