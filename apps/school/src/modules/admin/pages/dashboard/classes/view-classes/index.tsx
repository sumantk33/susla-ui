import {
  Card,
  DataTable,
  SectionDescription,
  SectionHeader,
  SectionTitle,
  useApi,
  useBreadCrumbs,
  usePaginationParams,
} from "@core/ui";
import { classesColumns, type ClassType } from "./columns";
import { useEffect } from "react";
import { PAGE_ROUTES } from "@/config/routes";
import { API_ROUTES } from "@/config/api-routes";
import { filterActiveClasses } from "./utils";

const ViewClasses = () => {
  const { updateCrumbs } = useBreadCrumbs();
  const pagination = usePaginationParams(3); // TODO: Need to update the total pages

  const { url } = API_ROUTES.ADMIN.CLASSES.GET_CLASSES;

  const {
    apiCall: getClasses,
    data: _classes,
    loading: getClassesLoading,
    error: getClassesError,
  } = useApi<ClassType[]>({
    url: url(),
    loadOnMount: true,
  });

  const classes = filterActiveClasses(_classes);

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

  useEffect(() => {
    getClasses();
  }, [getClasses]);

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
          data={classes}
          pagination={pagination}
          loading={getClassesLoading}
          error={getClassesError}
        />
      </div>
    </Card>
  );
};

export default ViewClasses;
