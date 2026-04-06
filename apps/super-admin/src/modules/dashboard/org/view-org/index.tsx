import {
  DataTable,
  Card,
  SectionDescription,
  SectionHeader,
  SectionTitle,
  usePaginationParams,
  useApi,
} from "@core/ui";
import { useEffect } from "react";
import { orgsColumns } from "./columns";
import { API_ROUTES } from "@/config/api-routes";
import type { OrgType } from "@/types/org";

const ViewOrgPage = () => {
  const { url: getOrgsUrl } = API_ROUTES.ORGS.GET_ORGS;

  const {
    apiCall: getOrgs,
    data: orgs,
    loading: getOrgsLoading,
    error: getOrgsError,
  } = useApi<OrgType[]>({
    url: getOrgsUrl(),
    loadOnMount: true,
  });

  const pagination = usePaginationParams(1);

  useEffect(() => {
    getOrgs();
  }, [getOrgs]);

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
          data={orgs ?? []}
          pagination={pagination}
          loading={getOrgsLoading}
          error={getOrgsError}
          totalCount={orgs?.length}
        />
      </div>
    </Card>
  );
};

export default ViewOrgPage;
