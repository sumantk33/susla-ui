import { PAGE_ROUTES } from "@/config/routes";
import {
  Button,
  Card,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLegend,
  FieldSet,
  If,
  SelectItem,
  Typography,
  useApi,
  useAppForm,
  useBreadCrumbs,
  toast,
  LoadingButton,
} from "@core/ui";
import { useEffect } from "react";
import { classOnboardSchema, type ClassOnboardSchemaType } from "./utils";
import { CLASS_ENUMS, SECTION_ENUMS } from "../../utils";
import { API_ROUTES } from "@/config/api-routes";
import { Link } from "react-router-dom";
import { ArrowLeftIcon } from "lucide-react";

type CreateClassPayloadProps = {
  name: string;
  division: string;
};

const CreateClasses = () => {
  const { updateCrumbs } = useBreadCrumbs();

  const { method, url } = API_ROUTES.ADMIN.CLASSES.CREATE_CLASS;
  const {
    apiCall: createClass,
    loading,
    error,
  } = useApi<undefined, CreateClassPayloadProps>({
    url: url(),
    method: method,
  });

  const form = useAppForm({
    defaultValues: {
      name: "",
      division: "",
      inchargeTeacher: "",
    } satisfies ClassOnboardSchemaType as ClassOnboardSchemaType,
    validators: { onSubmit: classOnboardSchema },
    onSubmit: async ({ value }) => {
      const payload = {
        name: value.name,
        division: value.division,
      };

      const everything = await createClass({
        body: payload,
      });
      console.log("first", everything);
      const { apiError } = everything;
      if (!apiError) {
        toast.success("Class created successfully");
      }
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
    <>
      <Button variant="link" className="mb-2" asChild>
        <Link to={PAGE_ROUTES.ADMIN.CLASSES}>
          <ArrowLeftIcon />
          Back to Classes
        </Link>
      </Button>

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
                  <div className="flex items-center gap-4">
                    <form.AppField name="name">
                      {(field) => (
                        <field.Select
                          label="Class"
                          isRequired
                          className="w-full"
                        >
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
                        <field.Select
                          label="Section"
                          isRequired
                          className="w-full"
                        >
                          {SECTION_ENUMS.map((_class) => (
                            <SelectItem key={_class} value={_class}>
                              {_class}
                            </SelectItem>
                          ))}
                        </field.Select>
                      )}
                    </form.AppField>
                  </div>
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
                <LoadingButton type="submit" loading={loading}>
                  Submit
                </LoadingButton>
                <Button variant="outline" type="button" disabled={loading}>
                  Cancel
                </Button>
              </Field>
            </FieldSet>
          </FieldGroup>
          <If test={!!error}>
            <Typography.error className="mt-2">{error}</Typography.error>
          </If>
        </form>
      </Card>
    </>
  );
};

export default CreateClasses;
