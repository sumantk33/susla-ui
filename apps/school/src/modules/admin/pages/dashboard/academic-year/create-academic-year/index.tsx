import {
  Card,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLegend,
  FieldSet,
  formatDate,
  If,
  LoadingButton,
  SelectItem,
  toast,
  Typography,
  useApi,
  useAppForm,
} from "@core/ui";
import {
  academicYearOnboardSchema,
  type AcademicYearOnboardSchemaType,
} from "./utils";
import { ACADEMIC_YEAR_ENUMS } from "../utils";
import { useState } from "react";
import { API_ROUTES } from "@/config/api-routes";
import { PAGE_ROUTES } from "@/config/routes";
import { ArrowLeftIcon } from "lucide-react";
import LinkButton from "@/components/link-buttons";

const CreateAcademicYear = () => {
  const currentYear = new Date().getFullYear();
  const nextYear = currentYear + 1;
  const [formError, setFormError] = useState<string>("");

  const { method, url } = API_ROUTES.ADMIN.ACADEMIC_YEAR.CREATE_ACADEMIC_YEAR;

  const {
    apiCall: createAcademicYear,
    loading: createAcademicYearLoading,
    error: createAcademicYearError,
  } = useApi<undefined, AcademicYearOnboardSchemaType>({
    url: url(),
    method: method,
  });

  const form = useAppForm({
    defaultValues: {
      start_year: new Date(currentYear, 0, 1).toISOString(), // January 1st of current year
      end_year: new Date(nextYear, 0, 1).toISOString(), // January 1st of next year
    } satisfies AcademicYearOnboardSchemaType as AcademicYearOnboardSchemaType,
    validators: {
      onSubmit: academicYearOnboardSchema,
    },
    onSubmit: async ({ value, formApi }) => {
      setFormError("");
      const { start_year, end_year } = value;
      if (start_year >= end_year) {
        setFormError("Start year must be less than end year");
        return;
      }
      const oneYearInMs = 365 * 24 * 60 * 60 * 1000;
      const difference =
        new Date(end_year).getTime() - new Date(start_year).getTime();
      if (difference > oneYearInMs) {
        setFormError(
          "The difference between end year and start year cannot be more than 1 year"
        );
        return;
      }
      const { apiError } = await createAcademicYear({
        body: {
          start_year: formatDate(new Date(start_year), "yyyy"),
          end_year: formatDate(new Date(end_year), "yyyy"),
        },
      });
      if (!apiError) {
        toast.success("Academic year created successfully");
        formApi.reset();
      }
    },
  });

  return (
    <>
      <LinkButton
        to={PAGE_ROUTES.ADMIN.ACADEMIC_YEAR}
        icon={<ArrowLeftIcon />}
        label="Back to Academic Years List"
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
              <FieldLegend>Create Academic Year</FieldLegend>
              <FieldDescription>
                Fill the details to create a academic year
              </FieldDescription>
              <FieldGroup className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div className="flex items-center gap-4">
                  <form.AppField name="start_year">
                    {(field) => (
                      <field.Select
                        label="Start Year"
                        isRequired
                        className="w-full"
                      >
                        {ACADEMIC_YEAR_ENUMS.map((yearDate) => (
                          <SelectItem
                            key={yearDate.getTime()}
                            value={yearDate.toISOString()}
                          >
                            {yearDate.getFullYear()}
                          </SelectItem>
                        ))}
                      </field.Select>
                    )}
                  </form.AppField>
                  <form.AppField name="end_year">
                    {(field) => (
                      <field.Select
                        label="End Year"
                        isRequired
                        className="w-full"
                      >
                        {ACADEMIC_YEAR_ENUMS.map((yearDate) => (
                          <SelectItem
                            key={yearDate.getTime()}
                            value={yearDate.toISOString()}
                          >
                            {yearDate.getFullYear()}
                          </SelectItem>
                        ))}
                      </field.Select>
                    )}
                  </form.AppField>
                </div>
              </FieldGroup>
              <Field orientation="horizontal">
                <LoadingButton
                  type="submit"
                  loading={createAcademicYearLoading}
                >
                  Submit
                </LoadingButton>
              </Field>
            </FieldSet>
          </FieldGroup>
          <If test={!!formError}>
            <Typography.error className="mt-2">
              {createAcademicYearLoading}
            </Typography.error>
          </If>
          <If test={!!createAcademicYearError}>
            <Typography.error className="mt-2">
              {createAcademicYearError}
            </Typography.error>
          </If>
        </form>
      </Card>
    </>
  );
};

export default CreateAcademicYear;
