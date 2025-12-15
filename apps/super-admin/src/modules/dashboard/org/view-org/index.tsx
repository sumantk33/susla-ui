import { PAGE_ROUTES } from "@/config/routes";
import {
  DataTable,
  Card,
  SectionDescription,
  SectionHeader,
  SectionTitle,
  useBreadCrumbs,
  usePaginationParams,
} from "@core/ui";
import { useEffect } from "react";
import { orgsMock } from "./mock";
import { orgsColumns } from "./columns";

const ViewOrgPage = () => {
  const { updateCrumbs } = useBreadCrumbs();
  const pagination = usePaginationParams(2); // TODO: Need to update the total pages

  useEffect(() => {
    updateCrumbs([
      {
        text: "Organizations",
        url: PAGE_ROUTES.ORG,
      },
      {
        text: "View Organization",
        url: PAGE_ROUTES.ORG,
      },
    ]);
  }, [updateCrumbs]);

  return (
    <Card>
      <SectionHeader>
        <SectionTitle>Organizations List</SectionTitle>
        <SectionDescription>
          All the organizations are listed here
        </SectionDescription>
      </SectionHeader>
      <div className="mt-4">
        <DataTable
          columns={orgsColumns}
          data={orgsMock}
          pagination={pagination}
        />
      </div>
    </Card>
  );
};

export default ViewOrgPage;
