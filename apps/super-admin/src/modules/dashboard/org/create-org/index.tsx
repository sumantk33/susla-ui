import { PAGE_ROUTES } from "@/config/routes";
import {
  Card,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLegend,
  FieldSet,
  If,
  InputGroupText,
  LoadingButton,
  toast,
  Typography,
  useApi,
  useAppForm,
  useBreadCrumbs,
} from "@core/ui";
import { useEffect } from "react";
import { orgOnboardSchema, type OrgOnboardSchemaType } from "./utils";
import { API_ROUTES } from "@/config/api-routes";
import { useNavigate } from "react-router-dom";

const CreateOrgPage = () => {
  const navigate = useNavigate();
  const { updateCrumbs } = useBreadCrumbs();

  const { url: createOrgUrl, method: createOrgMethod } =
    API_ROUTES.ORGS.CREATE_ORG;

  const {
    apiCall: createOrg,
    loading: createOrgLoading,
    error: createOrgError,
  } = useApi<undefined, OrgOnboardSchemaType>({
    url: createOrgUrl(),
    method: createOrgMethod,
  });

  const form = useAppForm({
    defaultValues: {
      name: "",
      domain: "",
      contact: "",
    } satisfies OrgOnboardSchemaType as OrgOnboardSchemaType,
    validators: {
      onSubmit: orgOnboardSchema,
    },
    onSubmit: async ({ value }) => {
      const payload = {
        name: value.name,
        domain: value.domain,
        contact: value.contact,
      };
      const { apiError } = await createOrg({ body: payload });
      if (!apiError) {
        toast.success("Organization created successfully");
        navigate(PAGE_ROUTES.ORG);
      } else {
        toast.error("Failed to create organization");
      }
    },

    listeners: {
      onChange: ({ formApi, fieldApi }) => {
        if (fieldApi.name === "contact") {
          const contact = fieldApi.getValue() ?? "";
          const numericOnly = String(contact)
            .replace(/[^0-9]/g, "")
            .slice(0, 10);
          if (String(contact) !== numericOnly) {
            try {
              formApi.setFieldValue(fieldApi.name, numericOnly);
            } catch {
              // Do nothing
            }
          }
        }
      },
    },
  });

  useEffect(() => {
    updateCrumbs([
      {
        text: "Organizations",
        url: PAGE_ROUTES.ORG,
      },
      {
        text: "Add Org",
        url: PAGE_ROUTES.ADD_ORG,
      },
    ]);
  }, [updateCrumbs]);

  return (
    <Card>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <FieldGroup>
          <FieldSet>
            <FieldLegend>Add Organization</FieldLegend>
            <FieldDescription>
              Fill the details to add a organization
            </FieldDescription>
            <FieldGroup className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <FieldGroup>
                <form.AppField name="name">
                  {(field) => <field.Input label="Name" isRequired />}
                </form.AppField>
                <form.AppField name="domain">
                  {(field) => (
                    <field.GroupInput
                      label="Domain name"
                      inputAddon={<InputGroupText>.susla.com</InputGroupText>}
                      inputAdornment="inline-end"
                    />
                  )}
                </form.AppField>
                <form.AppField name="contact">
                  {(field) => (
                    <field.GroupInput
                      label="Contact Number"
                      isRequired
                      inputAddon={<InputGroupText>+91</InputGroupText>}
                    />
                  )}
                </form.AppField>
                <Field orientation="horizontal">
                  <LoadingButton type="submit" loading={createOrgLoading}>
                    Create Organization
                  </LoadingButton>
                </Field>
                <Field>
                  <If test={!!createOrgError}>
                    <Typography.error className="mt-2">
                      {createOrgError}
                    </Typography.error>
                  </If>
                </Field>
              </FieldGroup>
            </FieldGroup>
          </FieldSet>
        </FieldGroup>
      </form>
    </Card>
  );
};

export default CreateOrgPage;
