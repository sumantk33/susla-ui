import { PAGE_ROUTES } from "@/config/routes";
import {
  Card,
  DataTable,
  SectionHeader,
  useBreadCrumbs,
  usePaginationParams,
  SectionTitle,
  SectionDescription,
  useApi,
} from "@core/ui";
import { useEffect } from "react";
import { studentsMock } from "./mock";
import { columns } from "./columns";
import { API_ROUTES } from "@/config/api-routes";
import { PlusIcon } from "lucide-react";
import LinkButton from "@/components/link-buttons";

const ViewStudents = () => {
  const { updateCrumbs } = useBreadCrumbs();
  const pagination = usePaginationParams(3); // TODO: Need to update the total pages

  const { apiCall: getStudents } = useApi({
    url: API_ROUTES.ADMIN.STUDENTS.GET_STUDENTS.url(),
  });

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

  useEffect(() => {
    getStudents();
  }, [getStudents]);

  return (
    <Card>
      <SectionHeader>
        <div className="flex justify-between items-center gap-4">
          <SectionTitle>Students List</SectionTitle>
          <LinkButton
            to={PAGE_ROUTES.ADMIN.STUDENTS_ADD}
            icon={<PlusIcon />}
            label="Add Student"
          />
        </div>
        <SectionDescription>
          All the students in your institution are listed here
        </SectionDescription>
      </SectionHeader>
      <div className="mt-4">
        <DataTable
          columns={columns}
          data={studentsMock}
          pagination={pagination}
        />
      </div>
    </Card>
  );
};

export default ViewStudents;
