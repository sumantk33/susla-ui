import { Outlet } from "react-router-dom";

export const TeacherBaseLayout = () => {
  return (
    <>
      <title>Teacher | Susla</title>
      <meta name="author" content="Susla" />
      <meta name="keywords" content={"Susla, Teacher's Dashboard"} />
      <Outlet />
    </>
  );
};
