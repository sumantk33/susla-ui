import { PAGE_ROUTES } from "@/config/routes";
import {
  Card,
  DataTable,
  SectionHeader,
  useBreadCrumbs,
  usePaginationParams,
  SectionTitle,
  SectionDescription,
} from "@core/ui";
import { useEffect } from "react";
import { payments } from "./mock";
import { columns } from "./columns";

const ViewStudents = () => {
  const { updateCrumbs } = useBreadCrumbs();
  const pagination = usePaginationParams(3); // TODO: Need to update the total pages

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
      <SectionHeader>
        <SectionTitle>Students</SectionTitle>
        <SectionDescription>View all ya students here lad</SectionDescription>
      </SectionHeader>
      <div className="mt-4">
        <DataTable columns={columns} data={payments} pagination={pagination} />
      </div>
    </Card>
  );
};

export default ViewStudents;
