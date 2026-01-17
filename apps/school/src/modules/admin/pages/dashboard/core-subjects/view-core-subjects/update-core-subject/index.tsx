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
  useApi,
  useAppForm,
} from "@core/ui";
import type { CoreSubjectType } from "../columns";

import { API_ROUTES } from "@/config/api-routes";
import type { CoreSubjectUpdateSchemaType } from "./utils.tsx";
import { coreSubjectUpdateSchema } from "./utils.tsx";

export const CoreSubjectSheet = ({
  selectedCoreSubject,
  open,
  onOpenChange,
  onSuccess,
}: {
  selectedCoreSubject: CoreSubjectType | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}) => {
  const { method, url } = API_ROUTES.ADMIN.CORE_SUBJECTS.UPDATE_CORE_SUBJECT;

  const { apiCall: updateCoreSubject, loading } = useApi<
    undefined,
    CoreSubjectUpdateSchemaType
  >({
    url: url(selectedCoreSubject?.id ?? ""),
    method: method,
  });

  const form = useAppForm({
    defaultValues: {
      name: selectedCoreSubject?.name ?? "",
      description: selectedCoreSubject?.description ?? "",
    } satisfies CoreSubjectUpdateSchemaType as CoreSubjectUpdateSchemaType,
    validators: { onSubmit: coreSubjectUpdateSchema },
    onSubmit: async ({ value, formApi }) => {
      const { apiError } = await updateCoreSubject({
        body: value,
      });
      if (!apiError) {
        toast.success("Core subject updated successfully");
        onSuccess();
        onOpenChange(false);
        formApi.reset();
      }
    },
  });

  if (!selectedCoreSubject) return;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="min-w-150">
        <SheetHeader>
          <SheetTitle>Core Subject Details</SheetTitle>
          <SheetDescription>
            View and manage core subject information for{" "}
            {selectedCoreSubject?.name}.
          </SheetDescription>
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
                <form.AppField name="name">
                  {(field) => (
                    <field.Input label="Name" isRequired placeholder="" />
                  )}
                </form.AppField>
                <form.AppField name="description">
                  {(field) => (
                    <field.Textarea label="Description of the subject" />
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
