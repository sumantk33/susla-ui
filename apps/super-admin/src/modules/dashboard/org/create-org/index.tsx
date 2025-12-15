import { PAGE_ROUTES } from "@/config/routes";
import {
  Button,
  Card,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLegend,
  FieldSet,
  InputGroupText,
  useAppForm,
  useBreadCrumbs,
} from "@core/ui";
import { useEffect } from "react";
import { orgOnboardSchema, type OrgOnboardSchemaType } from "./utils";

const CreateOrgPage = () => {
  const { updateCrumbs } = useBreadCrumbs();

  const form = useAppForm({
    defaultValues: {
      name: "",
      domain: "",
      contactNumber: "",
    } satisfies OrgOnboardSchemaType as OrgOnboardSchemaType,
    validators: {
      onSubmit: orgOnboardSchema,
    },
    onSubmit: async ({ value }) => {
      console.log("first", value);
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
                  {(field) => (
                    <field.Input
                      label="Name"
                      placeholder="Anamadheya"
                      isRequired
                    />
                  )}
                </form.AppField>
                <form.AppField name="domain">
                  {(field) => (
                    <field.GroupInput
                      label="Domain name"
                      inputAddon={<InputGroupText>@susla.com</InputGroupText>}
                      isRequired
                      inputAdornment="inline-end"
                    />
                  )}
                </form.AppField>
                <form.AppField name="contactNumber">
                  {(field) => (
                    <field.GroupInput
                      label="Contact Number"
                      inputAddon={<InputGroupText>+91</InputGroupText>}
                      isRequired
                    />
                  )}
                </form.AppField>
                <Field orientation="horizontal">
                  <Button type="submit">Submit</Button>
                  <Button variant="outline" type="button">
                    Cancel
                  </Button>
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
