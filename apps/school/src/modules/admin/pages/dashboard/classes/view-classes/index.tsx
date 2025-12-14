import {
  Card,
  DataTable,
  SectionDescription,
  SectionHeader,
  SectionTitle,
  useBreadCrumbs,
  usePaginationParams,
} from "@core/ui";
import { classesColumns } from "./columns";
import { classesMock } from "./mock";
import { useEffect } from "react";
import { PAGE_ROUTES } from "@/config/routes";

const ViewClasses = () => {
  const { updateCrumbs } = useBreadCrumbs();
  const pagination = usePaginationParams(3); // TODO: Need to update the total pages

  useEffect(() => {
    updateCrumbs([
      {
        text: "Classes",
        url: PAGE_ROUTES.ADMIN.CLASSES,
      },
      {
        text: "View Classes",
        url: PAGE_ROUTES.ADMIN.CLASSES,
      },
    ]);
  }, [updateCrumbs]);

  return (
    <Card>
      <SectionHeader>
        <SectionTitle>Classes List</SectionTitle>
        <SectionDescription>
          All the classes in your institution are listed here
        </SectionDescription>
      </SectionHeader>
      <div className="mt-4">
        <DataTable
          columns={classesColumns}
          data={classesMock}
          pagination={pagination}
        />
      </div>
    </Card>
  );
};

export default ViewClasses;
