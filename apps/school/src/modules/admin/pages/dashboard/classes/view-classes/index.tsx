import {
  Button,
  Card,
  DataTable,
  If,
  SectionDescription,
  SectionHeader,
  SectionTitle,
  useApi,
  useBreadCrumbs,
  usePaginationParams,
} from "@core/ui";
import { classesColumns, type ClassType } from "./columns";
import { useEffect, useState } from "react";
import { PAGE_ROUTES } from "@/config/routes";
import { API_ROUTES } from "@/config/api-routes";
import { filterActiveClasses } from "./utils";
import { ClassSheet } from "./update-classes";
import { PlusIcon } from "lucide-react";
import { Link } from "react-router-dom";

const ViewClasses = () => {
  const { updateCrumbs } = useBreadCrumbs();
  const pagination = usePaginationParams(3); // TODO: Need to update the total pages

  const [selectedClass, setSelectedClass] = useState<ClassType | null>(null);
  const [open, setOpen] = useState<boolean>(false);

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

  const handleRowAction = (class_id: string) => {
    setSelectedClass(classes.find((cls) => cls.class_id === class_id) || null);
    setOpen(true);
  };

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
    <>
      <Card>
        <SectionHeader>
          <div className="flex justify-between items-center gap-4">
            <SectionTitle>Classes List</SectionTitle>
            <Button variant="link" asChild>
              <Link to={PAGE_ROUTES.ADMIN.CLASSES_ADD}>
                <PlusIcon />
                Add Class
              </Link>
            </Button>
          </div>
          <SectionDescription>
            All the classes in your institution are listed here
          </SectionDescription>
        </SectionHeader>
        <div className="mt-4">
          <DataTable
            columns={classesColumns(handleRowAction)}
            data={classes}
            pagination={pagination}
            loading={getClassesLoading}
            error={getClassesError}
          />
        </div>
      </Card>

      <If test={open}>
        <ClassSheet
          selectedClass={selectedClass}
          open={open}
          onOpenChange={setOpen}
          onSuccess={() => getClasses()}
        />
      </If>
    </>
  );
};

export default ViewClasses;
