import { PAGE_ROUTES } from "@/config/routes";
import {
  Card,
  DataTable,
  SectionDescription,
  SectionHeader,
  SectionTitle,
  useBreadCrumbs,
  usePaginationParams,
  LinkButton,
  useApi,
  If,
} from "@core/ui";
import { useEffect, useMemo, useState } from "react";
import { teachersColumns } from "./columns";
import { PlusIcon } from "lucide-react";
import { API_ROUTES } from "@/config/api-routes";
import type { TeacherType } from "../create-teachers/utils";
import { formatTeachersData } from "./utils";
import { TeacherSheet } from "./update-teachers";

const ViewTeachers = () => {
  const { updateCrumbs } = useBreadCrumbs();
  const pagination = usePaginationParams(3); // TODO: Need to update the total pages
  const [selectedTeacher, setSelectedTeacher] = useState<TeacherType | null>(
    null,
  );
  const [open, setOpen] = useState<boolean>(false);

  const { method, url } = API_ROUTES.ADMIN.TEACHERS.GET_TEACHERS;

  const { apiCall: getTeachers, data: _teachers = [] } = useApi<TeacherType[]>({
    url: url(),
    method: method,
  });

  const teachers = useMemo(
    () => formatTeachersData(_teachers ?? []),
    [_teachers],
  );

  const handleRowAction = (user_id: string) => {
    setSelectedTeacher(
      teachers.find((teacher) => teacher.user_id === user_id) || null,
    );
    setOpen(true);
  };

  useEffect(() => {
    getTeachers();
  }, [getTeachers]);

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
    <>
      <Card>
        <SectionHeader>
          <div className="flex justify-between items-center">
            <SectionTitle>Teachers List</SectionTitle>
            <LinkButton
              to={PAGE_ROUTES.ADMIN.TEACHERS_ADD}
              icon={<PlusIcon />}
              label="Add Teacher"
            />
          </div>
          <SectionDescription>
            All the teachers in your institution are listed here
          </SectionDescription>
        </SectionHeader>
        <div className="mt-4">
          <DataTable
            columns={teachersColumns(handleRowAction)}
            data={teachers}
            pagination={pagination}
          />
        </div>
      </Card>

      <If test={open}>
        <TeacherSheet
          selectedTeacher={selectedTeacher}
          open={open}
          onOpenChange={setOpen}
          onSuccess={() => getTeachers()}
        />
      </If>
    </>
  );
};

export default ViewTeachers;
