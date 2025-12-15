import { PAGE_ROUTES } from "@/config/routes";
import {
  Card,
  DataTable,
  SectionDescription,
  SectionHeader,
  SectionTitle,
  useBreadCrumbs,
  usePaginationParams,
} from "@core/ui";
import { useEffect } from "react";
import { teachersColumns } from "./columns";
import { teachersMock } from "./mock";

const ViewTeachers = () => {
  const { updateCrumbs } = useBreadCrumbs();
  const pagination = usePaginationParams(3); // TODO: Need to update the total pages

  useEffect(() => {
    updateCrumbs([
      {
        text: "Teachers",
        url: PAGE_ROUTES.ADMIN.TEACHERS,
      },
      {
        text: "View Teacher",
        url: PAGE_ROUTES.ADMIN.TEACHERS,
      },
    ]);
  }, [updateCrumbs]);

  return (
    <Card>
      <SectionHeader>
        <SectionTitle>Teachers List</SectionTitle>
        <SectionDescription>
          All the teachers in your institution are listed here
        </SectionDescription>
      </SectionHeader>
      <div className="mt-4">
        <DataTable
          columns={teachersColumns}
          data={teachersMock}
          pagination={pagination}
        />
      </div>
    </Card>
  );
};

export default ViewTeachers;
