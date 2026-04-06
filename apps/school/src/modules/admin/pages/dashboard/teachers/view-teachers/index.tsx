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
} from "@core/ui";
import { useEffect, useMemo } from "react";
import { teachersColumns } from "./columns";
import { PlusIcon } from "lucide-react";
import { API_ROUTES } from "@/config/api-routes";
import type { TeacherType } from "../create-teachers/utils";
import { formatTeachersData } from "./utils";
import { useNavigate } from "react-router-dom";

const ViewTeachers = () => {
  const { updateCrumbs } = useBreadCrumbs();
  const navigate = useNavigate();

  const { method, url } = API_ROUTES.ADMIN.TEACHERS.GET_TEACHERS;

  const {
    apiCall: getTeachers,
    data: _teachers,
    meta: teachersMeta,
    loading: getTeachersLoading,
    error: getTeachersError,
  } = useApi<TeacherType[]>({
    url: url({}),
    method: method,
  });

  const { total_pages, total } = teachersMeta ?? {};

  const pagination = usePaginationParams(total_pages, 1);
  const { pageSize, pageNumber } = pagination;

  const teachers = useMemo(
    () => formatTeachersData(_teachers ?? []),
    [_teachers],
  );

  const handleUpdate = (user_id: string) => {
    navigate(PAGE_ROUTES.ADMIN.TEACHERS_UPDATE(user_id));
  };

  const handleDelete = (user_id: string) => {
    console.log("delete", user_id);
  };

  useEffect(() => {
    getTeachers({
      url: url({
        page_size: pageSize.toString(),
        page: pageNumber.toString(),
      }),
    });
  }, [getTeachers, pageSize, pageNumber, url]);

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
            columns={teachersColumns(handleUpdate, handleDelete, false)}
            data={teachers}
            pagination={pagination}
            totalCount={total}
            loading={getTeachersLoading}
            error={getTeachersError}
          />
        </div>
      </Card>
    </>
  );
};

export default ViewTeachers;
