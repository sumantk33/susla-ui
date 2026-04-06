import { API_ROUTES } from "@/config/api-routes";
import {
  Button,
  Card,
  CardContent,
  formatDate,
  SelectItem,
  toast,
  Typography,
  useApi,
  useAppForm,
} from "@core/ui";
import { useCallback, useEffect, useMemo, useState } from "react";
import { RefreshCw } from "lucide-react";
import {
  fetchStudentsListForAttendanceSchema,
  type AttendanceStatus,
  type FetchStudentsListForAttendanceSchemaType,
} from "./utils";
import type { MyClassType } from "../../classes/columns";
import type { StudentType } from "@/types/student";
import AttendanceUpdate from "./attendance-update";

const AddAttendance = () => {
  const { url: assignedClassesUrl } = API_ROUTES.TEACHER.ASSIGNED_CLASSES;

  const { url: getStudentsUrl } = API_ROUTES.ADMIN.STUDENTS.GET_STUDENTS;

  // const {
  //   url: getStudentsForAttendanceUrl,
  //   method: getStudentsForAttendanceMethod,
  // } = API_ROUTES.ATTENDANCE.GET_STUDENTS_FOR_ATTENDANCE;

  // const {
  //   apiCall: getStudentsForAttendance,
  //   data: studentsForAttendance,
  //   loading: getStudentsForAttendanceLoading,
  // } = useApi<StudentType[]>({
  //   url: getStudentsForAttendanceUrl({}),
  //   method: getStudentsForAttendanceMethod,
  // });

  const { url: submitAttendanceBulkUrl, method: submitAttendanceBulkMethod } =
    API_ROUTES.ATTENDANCE.SUBMIT_ATTENDANCE_BULK;

  const {
    apiCall: getAssignedClasses,
    data: assignedClasses,
    loading: getAssignedClassesLoading,
  } = useApi<MyClassType[]>({
    url: assignedClassesUrl(),
  });

  const {
    apiCall: getStudents,
    data: students,
    loading: getStudentsLoading,
  } = useApi<StudentType[], { class_id: string }>({
    url: getStudentsUrl({ class_id: "" }),
  });

  const {
    apiCall: submitAttendanceBulk,
    loading: submitAttendanceBulkLoading,
  } = useApi<
    void,
    {
      class_id: string;
      attendance_date: string;
      data: { student_id: string; status: AttendanceStatus }[];
    }
  >({
    url: submitAttendanceBulkUrl(),
    method: submitAttendanceBulkMethod,
  });

  const [statusByUserId, setStatusByUserId] = useState<
    Record<string, AttendanceStatus>
  >({});

  useEffect(() => {
    if (students?.length) {
      setStatusByUserId(
        Object.fromEntries(
          students.map((s) => [s.user_id, "present" as const]),
        ),
      );
    } else {
      setStatusByUserId({});
    }
  }, [students]);

  const setStatusForUser = useCallback(
    (userId: string, status: AttendanceStatus) => {
      setStatusByUserId((prev) => ({ ...prev, [userId]: status }));
    },
    [],
  );

  const form = useAppForm({
    defaultValues: {
      class_id: "",
      date: new Date(),
    } satisfies FetchStudentsListForAttendanceSchemaType as FetchStudentsListForAttendanceSchemaType,
    validators: { onSubmit: fetchStudentsListForAttendanceSchema },
    onSubmit: async ({ value }) => {
      const { apiError } = await getStudents({
        url: getStudentsUrl({
          class_id: value.class_id ?? "",
          page_size: "100",
        }),
        disableCache: true,
      });

      // const { apiError: apiErrorForAttendance } =
      //   await getStudentsForAttendance({
      //     url: getStudentsForAttendanceUrl({
      //       class_id: value.class_id ?? "",
      //       attendance_date: formatDate(value.date, "yyyy-MM-dd"),
      //     }),
      //   });

      if (apiError) {
        toast.error("Unable to fetch the students list");
        return;
      }
    },
  });

  const presentCount = useMemo(() => {
    if (!students?.length) return 0;
    return students.filter((s) => statusByUserId[s.user_id] === "present")
      .length;
  }, [students, statusByUserId]);

  const totalStudents = students?.length ?? 0;

  const handleSubmitAttendance = async () => {
    if (!students?.length) return;
    const payload = {
      class_id: form.state.values.class_id,
      attendance_date: formatDate(form.state.values.date, "yyyy-MM-dd"),
      data: students.map((s) => ({
        student_id: s.user_id,
        status: statusByUserId[s.user_id] ?? "present",
      })),
    };
    const { apiError } = await submitAttendanceBulk({ body: payload });
    if (apiError) {
      toast.error("Failed to submit attendance");
      return;
    }
    toast.success("Attendance submitted successfully");
  };

  useEffect(() => {
    getAssignedClasses();
  }, [getAssignedClasses]);

  return (
    <Card>
      <CardContent>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-xl space-y-2">
            <Typography.h2 className="text-2xl font-bold tracking-tight">
              Daily Attendance
            </Typography.h2>
            <Typography.muted className="text-base leading-relaxed">
              Manage and track student attendance for scheduled sessions.
              Accurate data ensures institutional integrity.
            </Typography.muted>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3 sm:justify-end">
            <div className="min-w-34 rounded-lg border border-border bg-background/80 px-4 py-3">
              <Typography.small className="text-muted-foreground uppercase tracking-wide">
                Total Students
              </Typography.small>
              <p className="text-2xl font-semibold tabular-nums text-foreground">
                {totalStudents}
              </p>
            </div>
            <div className="min-w-34 rounded-lg border border-border bg-background/80 px-4 py-3">
              <Typography.small className="text-muted-foreground uppercase tracking-wide">
                In Class
              </Typography.small>
              <p className="text-2xl font-semibold tabular-nums text-foreground">
                {presentCount}
              </p>
            </div>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
          className="mt-4"
        >
          <div className="flex flex-col items-stretch gap-4 lg:flex-row lg:items-end">
            <form.AppField name="class_id">
              {(field) => (
                <field.Select
                  label="Select Class"
                  isRequired
                  className="w-full flex-1"
                >
                  {assignedClasses?.map((_class) => (
                    <SelectItem key={_class.class_id} value={_class.class_id}>
                      {`${_class.class_name} - ${_class.section}`}
                    </SelectItem>
                  ))}
                </field.Select>
              )}
            </form.AppField>
            <form.AppField name="date">
              {(field) => (
                <field.DatePicker
                  className="w-full min-w-48 lg:w-56"
                  label="Date"
                  isRequired
                />
              )}
            </form.AppField>
            <Button
              type="submit"
              className="shrink-0 gap-2 lg:mb-0.5"
              disabled={getAssignedClassesLoading || getStudentsLoading}
            >
              <RefreshCw className="size-4" />
              Fetch
            </Button>
          </div>
        </form>

        {Array.isArray(students) ? (
          students.length > 0 ? (
            <AttendanceUpdate
              students={students ?? []}
              statusByUserId={statusByUserId}
              setStatusForUser={setStatusForUser}
              onSubmitAttendance={handleSubmitAttendance}
              loading={submitAttendanceBulkLoading}
            />
          ) : (
            <Typography.error className="mt-4">
              No students found for the selected class & date
            </Typography.error>
          )
        ) : null}
      </CardContent>
    </Card>
  );
};

export default AddAttendance;
