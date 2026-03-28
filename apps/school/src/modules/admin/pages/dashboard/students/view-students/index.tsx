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
  LinkButton,
  type PaginatedResponse,
} from "@core/ui";
import { useEffect } from "react";
import { columns } from "./columns";
import { API_ROUTES } from "@/config/api-routes";
import { PlusIcon } from "lucide-react";
import type { StudentType } from "@/types/student";

const ViewStudents = () => {
  const { updateCrumbs } = useBreadCrumbs();

  const { apiCall: getStudents, data: studentsPaginatedResponse } = useApi<
    PaginatedResponse<StudentType[], "students">
  >({
    url: API_ROUTES.ADMIN.STUDENTS.GET_STUDENTS.url({}),
  });

  const { students = [], total_pages } = studentsPaginatedResponse ?? {};
  const pagination = usePaginationParams(total_pages);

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
        <DataTable columns={columns} data={students} pagination={pagination} />
      </div>
    </Card>
  );
};

export default ViewStudents;
