import { PAGE_ROUTES } from "@/config/routes";
import {
  Card,
  Checkbox,
  FieldDescription,
  FieldGroup,
  FieldLegend,
  FieldSet,
  InputGroupText,
  Label,
  LinkButton,
  SelectItem,
  toast,
  useApi,
  useAppForm,
  WithHoc,
  EmptyState,
  Field,
  LoadingButton,
  Button,
  If,
  Typography,
} from "@core/ui";
import { ArrowLeftIcon, AtSignIcon } from "lucide-react";
import {
  BLOOD_GROUP_ENUMS,
  GENDER_ENUMS,
  MARITAL_STATUS_ENUMS,
} from "../../utils";
import {
  teacherOnboardSchema,
  type CreateTeacherPayload,
  type TeacherOnboardSchemaType,
  type TeacherType,
} from "../create-teachers/utils";
import { useEffect, useState, type ReactNode } from "react";
import { API_ROUTES } from "@/config/api-routes";
import { Link, useParams } from "react-router-dom";

const DoubleFields = ({ children }: { children: ReactNode }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{children}</div>
);

const UpdateTeachers = ({
  teacherId,
  teacher,
}: {
  teacherId: string;
  teacher: TeacherType;
}) => {
  console.log("first", { teacherId, teacher });
  const [isAddressCloned, setIsAddressCloned] = useState<boolean>(true);
  const { method, url } = API_ROUTES.ADMIN.TEACHERS.UPDATE_TEACHER;

  const {
    apiCall: updateTeacher,
    loading: updateTeacherLoading,
    error: updateTeacherError,
  } = useApi<undefined, CreateTeacherPayload>({
    url: url(teacherId),
    method: method,
  });

  const form = useAppForm({
    defaultValues: {
      first_name: teacher.first_name,
      last_name: teacher.last_name,
      gender: teacher.gender,
      date_of_birth: new Date(teacher.date_of_birth),
      father_or_husband_name: teacher.father_or_husband_name,
      correspondence_address: teacher.correspondence_address,
      permanent_address: teacher.permanent_address,
      contact_number: teacher.contact_number,
      emergency_contact_number: teacher.emergency_contact_number,
      blood_group: teacher.blood_group,
      email: teacher.email,
      marital_status: teacher.marital_status,
      aadhaar_no: teacher.aadhaar_no,
      pan_number: teacher.pan_number,
      experience: teacher.experience,
      account_number: teacher.account_number,
      ifsc_code: teacher.ifsc_code,
      branch_name: teacher.branch_name,
      designation: teacher.designation,
    } satisfies TeacherOnboardSchemaType as TeacherOnboardSchemaType,
    validators: {
      onSubmit: teacherOnboardSchema,
    },
    onSubmit: async ({ value, formApi }) => {
      const payload = {
        ...value,
        date_of_birth: value.date_of_birth.toISOString().split("T")[0],
      };
      const { apiError } = await updateTeacher({ body: payload });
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
              <FieldLegend>Update Teacher</FieldLegend>
              <FieldDescription>
                Fill the details to update the teacher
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
              <LoadingButton type="submit" loading={updateTeacherLoading}>
                Update
              </LoadingButton>
              <Button variant="outline" type="button" asChild>
                <Link to={PAGE_ROUTES.ADMIN.TEACHERS}>Cancel</Link>
              </Button>
            </Field>
          </FieldGroup>
          <If test={!!updateTeacherError}>
            <Typography.error className="mt-2">
              {updateTeacherError}
            </Typography.error>
          </If>
        </form>
      </Card>
    </>
  );
};

const UpdateTeachersWithHoc = () => {
  const { id } = useParams();

  const { method, url } = API_ROUTES.ADMIN.TEACHERS.GET_TEACHER;

  const {
    apiCall: getTeacher,
    data: teacher,
    loading,
    error,
  } = useApi<TeacherType>({
    url: url(id ?? ""),
    method: method,
    loadOnMount: true,
  });

  useEffect(() => {
    getTeacher();
  }, [getTeacher]);

  if (!teacher && !loading && !error)
    return <EmptyState errorMessage="Teacher not found" />;

  return (
    <WithHoc loading={loading} error={!!error} errorMessage={error}>
      <UpdateTeachers teacherId={id ?? ""} teacher={teacher as TeacherType} />
    </WithHoc>
  );
};

export default UpdateTeachersWithHoc;
