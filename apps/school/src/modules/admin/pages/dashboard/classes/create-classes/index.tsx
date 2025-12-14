import { PAGE_ROUTES } from "@/config/routes";
import {
  Button,
  Card,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLegend,
  FieldSet,
  SelectItem,
  useAppForm,
  useBreadCrumbs,
} from "@core/ui";
import { useEffect } from "react";
import { classOnboardSchema, type ClassOnboardSchemaType } from "./utils";
import { CLASS_ENUMS, SECTION_ENUMS } from "../../utils";

const CreateClasses = () => {
  const { updateCrumbs } = useBreadCrumbs();

  const form = useAppForm({
    defaultValues: {
      class: "",
      section: "",
      inchargeTeacher: "",
    } satisfies ClassOnboardSchemaType as ClassOnboardSchemaType,
    validators: { onSubmit: classOnboardSchema },
    onSubmit: async ({ value }) => {
      console.log("first", value);
    },
  });

  useEffect(() => {
    updateCrumbs([
      {
        text: "Classes",
        url: PAGE_ROUTES.ADMIN.CLASSES,
      },
      {
        text: "Add Class",
        url: PAGE_ROUTES.ADMIN.CLASSES_ADD,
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
            <FieldLegend>Add Class</FieldLegend>
            <FieldDescription>
              Fill the details to add a class to your institution
            </FieldDescription>
            <FieldGroup className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <FieldGroup>
                <form.AppField name="class">
                  {(field) => (
                    <field.Select label="Class" isRequired>
                      {CLASS_ENUMS.map((_class) => (
                        <SelectItem key={_class} value={_class}>
                          {_class}
                        </SelectItem>
                      ))}
                    </field.Select>
                  )}
                </form.AppField>
                <form.AppField name="section">
                  {(field) => (
                    <field.Select label="Section" isRequired>
                      {SECTION_ENUMS.map((_class) => (
                        <SelectItem key={_class} value={_class}>
                          {_class}
                        </SelectItem>
                      ))}
                    </field.Select>
                  )}
                </form.AppField>
                <form.AppField name="inchargeTeacher">
                  {(field) => (
                    <field.Input
                      label="Incharge Teacher Number"
                      description="Note: Incharge Teacher Number can be added later as well."
                    />
                  )}
                </form.AppField>
              </FieldGroup>
            </FieldGroup>
            <Field orientation="horizontal">
              <Button type="submit">Submit</Button>
              <Button variant="outline" type="button">
                Cancel
              </Button>
            </Field>
          </FieldSet>
        </FieldGroup>
      </form>
    </Card>
  );
};

export default CreateClasses;
