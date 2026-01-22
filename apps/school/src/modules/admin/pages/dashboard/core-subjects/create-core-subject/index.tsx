import LinkButton from "@/components/link-buttons";
import { API_ROUTES } from "@/config/api-routes";
import { PAGE_ROUTES } from "@/config/routes";
import {
  Card,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLegend,
  FieldSet,
  If,
  LoadingButton,
  toast,
  Typography,
  useApi,
  useAppForm,
} from "@core/ui";
import { ArrowLeftIcon } from "lucide-react";
import {
  coreSubjectOnboardSchema,
  type CoreSubjectOnboardSchemaType,
} from "./utils";

const CreateCoreSubject = () => {
  const { method, url } = API_ROUTES.ADMIN.CORE_SUBJECTS.CREATE_CORE_SUBJECT;

  const {
    apiCall: createCoreSubject,
    loading: createCoreSubjectLoading,
    error: createCoreSubjectError,
  } = useApi<undefined, CoreSubjectOnboardSchemaType>({
    url: url(),
    method: method,
  });

  const form = useAppForm({
    defaultValues: {
      name: "",
      description: "",
    } satisfies CoreSubjectOnboardSchemaType as CoreSubjectOnboardSchemaType,
    validators: { onSubmit: coreSubjectOnboardSchema },
    onSubmit: async ({ value, formApi }) => {
      const payload = {
        name: value.name,
        description: value.description,
      };

      const { apiError } = await createCoreSubject({
        body: payload,
      });

      if (!apiError) {
        toast.success("Core subject created successfully");
        formApi.reset();
      }
    },
  });

  return (
    <>
      <LinkButton
        to={PAGE_ROUTES.ADMIN.CORE_SUBJECTS}
        icon={<ArrowLeftIcon />}
        label="Back to Core Subjects List"
        className="mb-2"
      />
      <Card>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
        >
          <FieldGroup>
            <FieldSet>
              <FieldLegend>Add Core Subject</FieldLegend>
              <FieldDescription>
                Fill the details to add a core subject
              </FieldDescription>
              <FieldGroup className="grid grid-cols-1 gap-4 lg:grid-cols-2">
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
              </FieldGroup>
              <Field orientation="horizontal">
                <LoadingButton type="submit" loading={createCoreSubjectLoading}>
                  Submit
                </LoadingButton>
              </Field>
            </FieldSet>
          </FieldGroup>
          <If test={!!createCoreSubjectError}>
            <Typography.error className="mt-2">
              {createCoreSubjectError}
            </Typography.error>
          </If>
        </form>
      </Card>
    </>
  );
};

export default CreateCoreSubject;
