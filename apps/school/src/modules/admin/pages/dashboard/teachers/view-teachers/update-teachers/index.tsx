import {
  FieldGroup,
  FieldSet,
  LoadingButton,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  toast,
  Typography,
  useApi,
  useAppForm,
} from "@core/ui";
import type { TeacherType } from "../../create-teachers/utils";

import { API_ROUTES } from "@/config/api-routes";
import type { TeacherUpdateSchemaType } from "./utils";
import { teacherUpdateSchema } from "./utils";

export const TeacherSheet = ({
  selectedTeacher,
  open,
  onOpenChange,
  onSuccess,
}: {
  selectedTeacher: TeacherType | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}) => {
  const { method, url } = API_ROUTES.ADMIN.TEACHERS.UPDATE_TEACHER;

  const { apiCall: updateTeacher, loading } = useApi<
    undefined,
    TeacherUpdateSchemaType
  >({
    url: url(selectedTeacher?.user_id ?? ""),
    method: method,
  });

  const form = useAppForm({
    defaultValues: {
      first_name: selectedTeacher?.first_name ?? "",
      last_name: selectedTeacher?.last_name ?? "",
    } satisfies TeacherUpdateSchemaType as TeacherUpdateSchemaType,
    validators: { onSubmit: teacherUpdateSchema },
    onSubmit: async ({ value, formApi }) => {
      const { apiError } = await updateTeacher({
        body: value,
      });
      if (!apiError) {
        toast.success("Teacher updated successfully");
        onSuccess();
        onOpenChange(false);
        formApi.reset();
      }
    },
  });

  if (!selectedTeacher) return;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="min-w-150">
        <SheetHeader>
          <SheetTitle>Teacher Details</SheetTitle>
          <SheetDescription>
            View and manage teacher information for{" "}
            {selectedTeacher?.first_name} {selectedTeacher?.last_name}.
          </SheetDescription>
          <Typography.muted>
            <span className="underline underline-offset-2">Coming Soon:</span>{" "}
            All the releveant fields will be added here.
          </Typography.muted>
        </SheetHeader>
        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
          className="flex-1 overflow-y-auto px-4"
        >
          <FieldGroup>
            <FieldSet>
              <FieldGroup>
                <form.AppField name="first_name">
                  {(field) => (
                    <field.Input label="Full Name" isRequired placeholder="" />
                  )}
                </form.AppField>
                <form.AppField name="last_name">
                  {(field) => (
                    <field.Input label="Last Name" isRequired placeholder="" />
                  )}
                </form.AppField>
              </FieldGroup>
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
