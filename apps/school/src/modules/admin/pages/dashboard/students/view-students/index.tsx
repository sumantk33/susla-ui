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
  Button,
} from "@core/ui";
import { useEffect } from "react";
import { studentsMock } from "./mock";
import { columns } from "./columns";
import { API_ROUTES } from "@/config/api-routes";
import { Link } from "react-router-dom";
import { PlusIcon } from "lucide-react";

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
          <Button variant="link" asChild>
            <Link to={PAGE_ROUTES.ADMIN.STUDENTS_ADD}>
              <PlusIcon />
              Add Student
            </Link>
          </Button>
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
