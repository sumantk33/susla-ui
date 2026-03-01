import { PAGE_ROUTES } from "@/config/routes";
import {
  Button,
  Card,
  Checkbox,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLegend,
  FieldSet,
  InputGroupText,
  Label,
  SelectItem,
  useAppForm,
  useBreadCrumbs,
  LinkButton,
  useApi,
  toast,
  If,
  Typography,
  LoadingButton,
} from "@core/ui";
import { useEffect, useState, type ReactNode } from "react";
import {
  teacherOnboardSchema,
  type TeacherOnboardSchemaType,
  type CreateTeacherPayload,
} from "./utils";
import {
  BLOOD_GROUP_ENUMS,
  GENDER_ENUMS,
  MARITAL_STATUS_ENUMS,
} from "../../utils";
import { ArrowLeftIcon, AtSignIcon } from "lucide-react";
import { API_ROUTES } from "@/config/api-routes";

const DoubleFields = ({ children }: { children: ReactNode }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{children}</div>
);

const CreateTeachersView = () => {
  const { updateCrumbs } = useBreadCrumbs();

  const [isAddressCloned, setIsAddressCloned] = useState<boolean>(true);

  const { method, url } = API_ROUTES.ADMIN.TEACHERS.CREATE_TEACHER;

  const {
    apiCall: createTeacher,
    loading: createTeacherLoading,
    error: createTeacherError,
  } = useApi<undefined, CreateTeacherPayload>({
    url: url(),
    method: method,
  });

  const form = useAppForm({
    defaultValues: {
      first_name: "",
      last_name: "",
      gender: GENDER_ENUMS[0],
      date_of_birth: new Date(),
      father_or_husband_name: "",
      correspondence_address: "",
      permanent_address: "",
      contact_number: "",
      emergency_contact_number: "",
      blood_group: BLOOD_GROUP_ENUMS[0],
      email: "",
      marital_status: MARITAL_STATUS_ENUMS[1],
      aadhaar_no: "",
      pan_number: "",
      experience: "",
      account_number: "",
      ifsc_code: "",
      branch_name: "",
      designation: "",
    } satisfies TeacherOnboardSchemaType as TeacherOnboardSchemaType,
    validators: {
      onSubmit: teacherOnboardSchema,
    },
    onSubmit: async ({ value, formApi }) => {
      const payload = {
        ...value,
        date_of_birth: value.date_of_birth.toISOString().split("T")[0],
      };
      const { apiError } = await createTeacher({ body: payload });
      if (!apiError) {
        toast.success("Teacher created successfully");
        formApi.reset();
      } else {
        toast.error("Failed to create teacher");
      }
    },
    listeners: {
      onChange: ({ formApi, fieldApi }) => {
        if (fieldApi.name === "correspondence_address" && isAddressCloned) {
          formApi.setFieldValue("permanent_address", fieldApi.getValue());
        }

        if (
          fieldApi.name === "contact_number" ||
          fieldApi.name === "emergency_contact_number"
        ) {
          const phoneNumber = fieldApi.getValue() ?? "";
          const numericOnly = String(phoneNumber)
            .replace(/[^0-9]/g, "")
            .slice(0, 10);
          if (String(phoneNumber) !== numericOnly) {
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

  const handleAddressCheckChange = (checked: boolean | string) => {
    setIsAddressCloned(checked === true);
    if (checked === true) {
      form.setFieldValue(
        "permanent_address",
        form.getFieldValue("correspondence_address"),
      );
    }
  };

  useEffect(() => {
    updateCrumbs([
      {
        text: "Teachers",
        url: PAGE_ROUTES.ADMIN.TEACHERS,
      },
      {
        text: "Add Teacher",
        url: PAGE_ROUTES.ADMIN.TEACHERS_ADD,
      },
    ]);
  }, [updateCrumbs]);

  return (
    <>
      <LinkButton
        to={PAGE_ROUTES.ADMIN.TEACHERS}
        icon={<ArrowLeftIcon />}
        label="Back to Teachers List"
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
              <FieldLegend>Add Teacher</FieldLegend>
              <FieldDescription>
                Fill the details to add a teacher to your institution
              </FieldDescription>
              <FieldGroup className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <FieldGroup>
                  <DoubleFields>
                    <form.AppField name="first_name">
                      {(field) => (
                        <field.Input
                          label="First Name"
                          placeholder="Anamadheya"
                          isRequired
                        />
                      )}
                    </form.AppField>
                    <form.AppField name="last_name">
                      {(field) => (
                        <field.Input
                          label="Last Name"
                          placeholder="Ashok Kumar"
                          isRequired
                        />
                      )}
                    </form.AppField>
                  </DoubleFields>
                  <DoubleFields>
                    <form.AppField name="date_of_birth">
                      {(field) => (
                        <field.DatePicker label="Date of Birth" isRequired />
                      )}
                    </form.AppField>
                    <form.AppField name="gender">
                      {(field) => (
                        <field.Select
                          label="Gender"
                          isRequired
                          className="w-full"
                        >
                          {GENDER_ENUMS.map((gender) => (
                            <SelectItem key={gender} value={gender}>
                              {gender}
                            </SelectItem>
                          ))}
                        </field.Select>
                      )}
                    </form.AppField>
                  </DoubleFields>
                  <DoubleFields>
                    <form.AppField name="aadhaar_no">
                      {(field) => (
                        <field.Input
                          isRequired
                          label="Aadhar Number"
                          placeholder=""
                        />
                      )}
                    </form.AppField>
                    <form.AppField name="pan_number">
                      {(field) => (
                        <field.Input
                          isRequired
                          label="PAN Number"
                          placeholder=""
                        />
                      )}
                    </form.AppField>
                  </DoubleFields>
                  <form.AppField name="correspondence_address">
                    {(field) => (
                      <field.Textarea
                        label="Correspondence Address"
                        isRequired
                      />
                    )}
                  </form.AppField>

                  <form.AppField name="permanent_address">
                    {(field) => (
                      <>
                        <field.Textarea label="Permanent Address" isRequired />
                        <div className="flex items-start gap-3 mt-2">
                          <Checkbox
                            id="perm_address_toggle"
                            checked={isAddressCloned}
                            onCheckedChange={handleAddressCheckChange}
                          />
                          <Label htmlFor="perm_address_toggle">
                            Same as Correspondence Address
                          </Label>
                        </div>
                      </>
                    )}
                  </form.AppField>
                </FieldGroup>
                <FieldGroup>
                  <DoubleFields>
                    <form.AppField name="designation">
                      {(field) => (
                        <field.Input
                          isRequired
                          label="Designation"
                          placeholder=""
                        />
                      )}
                    </form.AppField>
                    <form.AppField name="experience">
                      {(field) => (
                        <field.Input
                          isRequired
                          label="Years of Experience"
                          placeholder=""
                        />
                      )}
                    </form.AppField>
                  </DoubleFields>
                  <DoubleFields>
                    <form.AppField name="contact_number">
                      {(field) => (
                        <field.GroupInput
                          label="Contact Number"
                          inputAddon={<InputGroupText>+91</InputGroupText>}
                          isRequired
                        />
                      )}
                    </form.AppField>
                    <form.AppField name="emergency_contact_number">
                      {(field) => (
                        <field.GroupInput
                          label="Emergency Contact Number"
                          inputAddon={<InputGroupText>+91</InputGroupText>}
                          isRequired
                        />
                      )}
                    </form.AppField>
                  </DoubleFields>
                  <DoubleFields>
                    <form.AppField name="blood_group">
                      {(field) => (
                        <field.Select
                          label="Blood Group"
                          isRequired
                          className="w-full"
                        >
                          {BLOOD_GROUP_ENUMS.map((group) => (
                            <SelectItem key={group} value={group}>
                              {group}
                            </SelectItem>
                          ))}
                        </field.Select>
                      )}
                    </form.AppField>
                    <form.AppField name="email">
                      {(field) => (
                        <field.GroupInput
                          label="Email"
                          placeholder="student.email@gmail.com"
                          inputAddon={<AtSignIcon />}
                          isRequired
                        />
                      )}
                    </form.AppField>
                  </DoubleFields>
                  <DoubleFields>
                    <form.AppField name="marital_status">
                      {(field) => (
                        <field.Select
                          label="Marital Status"
                          isRequired
                          className="w-full"
                        >
                          {MARITAL_STATUS_ENUMS.map((status) => (
                            <SelectItem key={status} value={status}>
                              {status}
                            </SelectItem>
                          ))}
                        </field.Select>
                      )}
                    </form.AppField>
                    <form.AppField name="father_or_husband_name">
                      {(field) => (
                        <field.Input
                          isRequired
                          label="Spouse/Father's Name"
                          placeholder=""
                        />
                      )}
                    </form.AppField>
                  </DoubleFields>
                  <DoubleFields>
                    <form.AppField name="account_number">
                      {(field) => (
                        <field.Input
                          isRequired
                          label="Account Number"
                          placeholder=""
                        />
                      )}
                    </form.AppField>
                    <form.AppField name="ifsc_code">
                      {(field) => (
                        <field.Input
                          isRequired
                          label="IFSC Code"
                          placeholder=""
                        />
                      )}
                    </form.AppField>
                  </DoubleFields>
                  <DoubleFields>
                    <form.AppField name="branch_name">
                      {(field) => (
                        <field.Input
                          isRequired
                          label="Branch Name"
                          placeholder=""
                        />
                      )}
                    </form.AppField>
                  </DoubleFields>
                </FieldGroup>
              </FieldGroup>
            </FieldSet>
            <Field orientation="horizontal">
              <LoadingButton type="submit" loading={createTeacherLoading}>
                Submit
              </LoadingButton>
              <Button variant="outline" type="button">
                Cancel
              </Button>
            </Field>
          </FieldGroup>
          <If test={!!createTeacherError}>
            <Typography.error className="mt-2">
              {createTeacherError}
            </Typography.error>
          </If>
        </form>
      </Card>
    </>
  );
};

export default CreateTeachersView;
