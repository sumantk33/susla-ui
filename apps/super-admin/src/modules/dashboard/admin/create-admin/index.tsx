import { API_ROUTES } from "@/config/api-routes";
import type { OrgType } from "@/types/org";
import {
  Card,
  Field,
  FieldGroup,
  If,
  LoadingButton,
  SectionDescription,
  SectionHeader,
  SectionTitle,
  SelectItem,
  toast,
  Typography,
  useApi,
  useAppForm,
} from "@core/ui";
import { useEffect } from "react";
import { adminOnboardSchema, type AdminOnboardSchemaType } from "./utils";
import { AtSignIcon } from "lucide-react";

const CreateAdminPage = () => {
  const { url: getOrgsUrl } = API_ROUTES.ORGS.GET_ORGS;
  const { url: createAdminUrl, method: createAdminMethod } =
    API_ROUTES.ADMINS.CREATE_ADMIN;
  const {
    apiCall: getOrgs,
    data: orgs,
    loading: getOrgsLoading,
    error: getOrgsError,
  } = useApi<OrgType[]>({
    url: getOrgsUrl(),
    loadOnMount: true,
  });

  const {
    apiCall: createAdmin,
    loading: createAdminLoading,
    error: createAdminError,
  } = useApi<undefined, AdminOnboardSchemaType>({
    url: createAdminUrl(),
    method: createAdminMethod,
  });

  const form = useAppForm({
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      password: "",
      org_name: "",
      user_type: "admin",
    } satisfies AdminOnboardSchemaType as AdminOnboardSchemaType,
    validators: {
      onSubmit: adminOnboardSchema,
    },
    onSubmit: async ({ value, formApi }) => {
      const { apiError } = await createAdmin({ body: value });
      if (!apiError) {
        toast.success("Admin created successfully");
        formApi.reset();
      } else {
        toast.error("Failed to create admin");
      }
    },
  });

  useEffect(() => {
    getOrgs();
  }, [getOrgs]);

  return (
    <Card>
      <SectionHeader>
        <SectionTitle>Create Admin</SectionTitle>
        <SectionDescription>
          Fill the details to create a new admin
        </SectionDescription>
      </SectionHeader>

      <form
        className="mt-6"
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <FieldGroup>
          <form.AppField name="org_name">
            {(field) => (
              <field.Select
                label="Organization"
                isRequired
                className="w-full lg:w-6/12"
              >
                {getOrgsLoading || getOrgsError ? (
                  <SelectItem value="__no_class__" disabled>
                    {getOrgsLoading ? (
                      "Loading..."
                    ) : (
                      <Typography.error>{getOrgsError}</Typography.error>
                    )}
                  </SelectItem>
                ) : (
                  orgs?.map((org) => (
                    <SelectItem key={org.id} value={org.name}>
                      {org.name}
                    </SelectItem>
                  ))
                )}
              </field.Select>
            )}
          </form.AppField>
          <FieldGroup className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <form.AppField name="first_name">
              {(field) => <field.Input label="First Name" isRequired />}
            </form.AppField>
            <form.AppField name="last_name">
              {(field) => <field.Input label="Last Name" isRequired />}
            </form.AppField>
            <form.AppField name="email">
              {(field) => (
                <field.GroupInput
                  label="Email"
                  placeholder=""
                  inputAddon={<AtSignIcon />}
                  isRequired
                />
              )}
            </form.AppField>
            <form.AppField name="password">
              {(field) => <field.Input label="Password" isRequired />}
            </form.AppField>
          </FieldGroup>
          <Field>
            <LoadingButton
              type="submit"
              loading={createAdminLoading}
              className="w-fit"
            >
              Create Admin
            </LoadingButton>
          </Field>
          <If test={!!createAdminError}>
            <Typography.error className="mt-2">
              {createAdminError}
            </Typography.error>
          </If>
        </FieldGroup>
      </form>
    </Card>
  );
};

export default CreateAdminPage;
