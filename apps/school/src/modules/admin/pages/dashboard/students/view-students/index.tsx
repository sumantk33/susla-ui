import { PAGE_ROUTES } from "@/config/routes";
import { Card, CardDescription, CardTitle, useBreadCrumbs } from "@core/ui";
import { useEffect } from "react";

const ViewStudents = () => {
  const { updateCrumbs } = useBreadCrumbs();

  useEffect(() => {
    updateCrumbs([
      {
        text: "Students",
        url: PAGE_ROUTES.ADMIN.STUDENTS,
      },
      {
        text: "View Student",
        url: PAGE_ROUTES.ADMIN.STUDENTS,
      },
    ]);
  }, [updateCrumbs]);

  return (
    <Card>
      <CardTitle>Students</CardTitle>
      <CardDescription>View all ya students here lad</CardDescription>
    </Card>
  );
};

export default ViewStudents;
