import { API_ROUTES } from "@/config/api-routes";
import type { ClassType } from "@/modules/admin/pages/dashboard/classes/view-classes/columns";
import {
  Button,
  Card,
  CardDescription,
  CardTitle,
  Label,
  SelectItem,
  toast,
  useApi,
  useAppForm,
} from "@core/ui";
import { useEffect } from "react";
import {
  fetchStudentsListForAttendanceSchema,
  type FetchStudentsListForAttendanceSchemaType,
} from "./utils";

const AddAttendance = () => {
  const { method: getClassesMethod, url: getClassesUrl } =
    API_ROUTES.CLASSES.GET_CLASSES;
  const { method: getClassDetailsMethod, url: getClassDetailsUrl } =
    API_ROUTES.CLASSES.GET_CLASS_DETAILS;

  const {
    apiCall: getClasses,
    data: classes,
    loading: getClassesLoading,
    error: getClassesError,
  } = useApi<ClassType[]>({
    url: getClassesUrl(),
    method: getClassesMethod,
    loadOnMount: true,
  });

  const {
    apiCall: getClassDetails,
    data: classDetails,
    // loading: getClassDetailsLoading,
    // error: getClassDetailsError,
  } = useApi<ClassType>({
    url: getClassDetailsUrl(""),
    method: getClassDetailsMethod,
  });

  const form = useAppForm({
    defaultValues: {
      class_id: "",
      date: new Date(),
    } satisfies FetchStudentsListForAttendanceSchemaType as FetchStudentsListForAttendanceSchemaType,
    validators: { onSubmit: fetchStudentsListForAttendanceSchema },
    onSubmit: async ({ value }) => {
      console.log(value);
      const { apiError } = await getClassDetails({
        url: getClassDetailsUrl(value.class_id),
      });
      if (apiError) {
        toast.error(apiError);
      } else {
        console.log(classDetails);
      }
    },
  });

  useEffect(() => {
    getClasses();
  }, [getClasses]);

  return (
    <Card>
      <CardTitle>Add Attendance</CardTitle>
      <CardDescription>
        Select a class and section to add attendance
      </CardDescription>

      <div className="mt-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
        >
          <div className="flex flex-row items-start gap-4 w-auto">
            <form.AppField name="class_id">
              {(field) => (
                <field.Select
                  label="Class"
                  disabled={getClassesLoading}
                  error={getClassesError}
                  isRequired
                  className="w-full"
                >
                  {classes?.map((_class: ClassType) => (
                    <SelectItem key={_class.class_id} value={_class.class_id}>
                      {`${_class.name} - ${_class.division}`}
                    </SelectItem>
                  ))}
                </field.Select>
              )}
            </form.AppField>
            <form.AppField name="date">
              {(field) => (
                <field.DatePicker className="w-64" label="Date" isRequired />
              )}
            </form.AppField>
            <div className="flex flex-col gap-4">
              <Label className="text-white">Search</Label>
              <Button type="submit" disabled={getClassesLoading}>
                Fetch Students
              </Button>
            </div>
          </div>
        </form>
      </div>
    </Card>
  );
};

export default AddAttendance;
