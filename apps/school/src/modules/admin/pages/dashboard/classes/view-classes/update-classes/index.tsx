import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
  FieldGroup,
  FieldSet,
  LoadingButton,
  SelectItem,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  toast,
  useApi,
  useAppForm,
} from "@core/ui";
import type { ClassType } from "../columns";
import type { ClassUpdateSchemaType } from "./utils";
import { classUpdateSchema } from "./utils";

import { CLASS_ENUMS, SECTION_ENUMS } from "../../../utils";
import { API_ROUTES } from "@/config/api-routes";
import { Trash2Icon } from "lucide-react";
import type { TeacherType } from "../../../teachers/create-teachers/utils";
import { useEffect } from "react";

interface UpdateClassPayloadProps {
  name?: string;
  division?: string;
  inchargeTeacher?: string;
}

export const ClassSheet = ({
  selectedClass,
  open,
  onOpenChange,
  onSuccess,
}: {
  selectedClass: ClassType | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}) => {
  const { method, url } = API_ROUTES.CLASSES.UPDATE_CLASS;
  const { method: deleteMethod, url: deleteUrl } =
    API_ROUTES.CLASSES.DELETE_CLASS;
  const { url: getTeachersUrl } = API_ROUTES.ADMIN.TEACHERS.GET_TEACHERS;

  const { apiCall: updateClass, loading } = useApi<
    undefined,
    UpdateClassPayloadProps
  >({
    url: url(selectedClass?.class_id ?? ""),
    method: method,
  });

  const { apiCall: deleteClass, loading: deleteLoading } = useApi({
    url: deleteUrl(selectedClass?.class_id ?? ""),
    method: deleteMethod,
  });

  const { apiCall: getTeachers, data: teachers } = useApi<TeacherType[]>({
    url: getTeachersUrl({}),
  });

  const form = useAppForm({
    defaultValues: {
      name: selectedClass?.name ?? "",
      division: selectedClass?.division ?? "",
      teacher_in_charge: selectedClass?.teacher_in_charge ?? "",
    } satisfies ClassUpdateSchemaType as ClassUpdateSchemaType,
    validators: { onSubmit: classUpdateSchema },
    onSubmit: async ({ value, formApi }) => {
      const { apiError } = await updateClass({
        body: value,
      });
      if (!apiError) {
        toast.success("Class updated successfully");
        onSuccess();
        onOpenChange(false);
        formApi.reset();
      }
    },
  });

  const handleDelete = async () => {
    const { apiError } = await deleteClass();
    if (!apiError) {
      toast.success("Class deleted successfully");
      onSuccess();
      onOpenChange(false);
    }
  };

  useEffect(() => {
    getTeachers();
  }, [getTeachers]);

  if (!selectedClass) return;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="min-w-150">
        <SheetHeader>
          <SheetTitle>Class Details</SheetTitle>
          <SheetDescription>
            View and manage class information for {selectedClass?.name}{" "}
            {selectedClass?.division}.
          </SheetDescription>
        </SheetHeader>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              type="button"
              variant="destructive"
              className=" ml-auto mr-4"
            >
              <Trash2Icon />
              Delete
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>
                Are you sure you want to delete this class?
              </AlertDialogTitle>
              <AlertDialogDescription>
                This will delete the class and all the data associated with it.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction asChild>
                <LoadingButton
                  type="button"
                  variant="destructive"
                  onClick={handleDelete}
                  loading={deleteLoading}
                >
                  Confirm
                </LoadingButton>
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
          className="flex-1 overflow-y-auto px-4"
        >
          <FieldGroup>
            <FieldSet>
              <form.AppField name="name">
                {(field) => (
                  <field.Select label="Class" isRequired className="w-full">
                    {CLASS_ENUMS.map((_class) => (
                      <SelectItem key={_class} value={_class}>
                        {_class}
                      </SelectItem>
                    ))}
                  </field.Select>
                )}
              </form.AppField>
              <form.AppField name="division">
                {(field) => (
                  <field.Select label="Section" isRequired className="w-full">
                    {SECTION_ENUMS.map((_class) => (
                      <SelectItem key={_class} value={_class}>
                        {_class}
                      </SelectItem>
                    ))}
                  </field.Select>
                )}
              </form.AppField>
              <form.AppField name="teacher_in_charge">
                {(field) => (
                  <field.Select
                    label="Incharge Teacher"
                    isRequired
                    className="w-full"
                  >
                    {teachers?.map((teacher) => (
                      <SelectItem key={teacher.user_id} value={teacher.user_id}>
                        {teacher.name}
                      </SelectItem>
                    ))}
                  </field.Select>
                )}
              </form.AppField>
            </FieldSet>
          </FieldGroup>
        </form>
        <SheetFooter>
          <LoadingButton
            type="submit"
            onClick={() => form.handleSubmit()}
            loading={loading}
          >
            Update
          </LoadingButton>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
