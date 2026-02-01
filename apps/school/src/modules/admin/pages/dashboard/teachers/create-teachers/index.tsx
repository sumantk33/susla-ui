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
} from "@core/ui";
import { useEffect, useState, type ReactNode } from "react";
import { teacherOnboardSchema, type TeacherOnboardSchemaType } from "./utils";
import { BLOOD_GROUP_ENUMS, GENDER_ENUMS } from "../../utils";
import { ArrowLeftIcon, AtSignIcon } from "lucide-react";

const DoubleFields = ({ children }: { children: ReactNode }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{children}</div>
);

const CreateTeachersView = () => {
  const { updateCrumbs } = useBreadCrumbs();

  const [isAddressCloned, setIsAddressCloned] = useState<boolean>(true);



  const form = useAppForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      gender: GENDER_ENUMS[0],
      dob: new Date(),
      spouseOrFatherName: "",
      correspondenceAddress: "",
      permanentAddress: "",
      contactNumber: undefined,
      emergencyContactNumber: undefined,
      bloodGroup: BLOOD_GROUP_ENUMS[0],
      email: "",
      maritalStatus: "",
      aadharNumber: "",
      panNumber: "",
      experience: "",
      accNumber: "",
      ifscCode: "",
      branchName: "",
      designation: "",
    } satisfies TeacherOnboardSchemaType as TeacherOnboardSchemaType,
    validators: {
      onSubmit: teacherOnboardSchema,
    },
    onSubmit: async ({ value }) => {
      console.log("first", value);
    },
    listeners: {
      onChange: ({ formApi, fieldApi }) => {
        if (fieldApi.name === "correspondenceAddress" && isAddressCloned) {
          formApi.setFieldValue("permanentAddress", fieldApi.getValue());
        }

        if (
          fieldApi.name === "contactNumber" ||
          fieldApi.name === "emergencyContactNumber"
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
        "permanentAddress",
        form.getFieldValue("correspondenceAddress")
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
                    <form.AppField name="firstName">
                      {(field) => (
                        <field.Input
                          label="First Name"
                          placeholder="Anamadheya"
                          isRequired
                        />
                      )}
                    </form.AppField>
                    <form.AppField name="lastName">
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
                    <form.AppField name="dob">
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
                    <form.AppField name="aadharNumber">
                      {(field) => (
                        <field.Input
                          isRequired
                          label="Aadhar Number"
                          placeholder=""
                        />
                      )}
                    </form.AppField>
                    <form.AppField name="panNumber">
                      {(field) => (
                        <field.Input
                          isRequired
                          label="PAN Number"
                          placeholder=""
                        />
                      )}
                    </form.AppField>
                  </DoubleFields>
                  <form.AppField name="correspondenceAddress">
                    {(field) => (
                      <field.Textarea
                        label="Correspondence Address"
                        isRequired
                      />
                    )}
                  </form.AppField>

                  <form.AppField name="permanentAddress">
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
                    <form.AppField name="contactNumber">
                      {(field) => (
                        <field.GroupInput
                          label="Contact Number"
                          inputAddon={<InputGroupText>+91</InputGroupText>}
                          isRequired
                        />
                      )}
                    </form.AppField>
                    <form.AppField name="emergencyContactNumber">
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
                    <form.AppField name="bloodGroup">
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
                    <form.AppField name="maritalStatus">
                      {(field) => (
                        <field.Input
                          isRequired
                          label="Marital Status"
                          placeholder=""
                        />
                      )}
                    </form.AppField>
                    <form.AppField name="spouseOrFatherName">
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
                    <form.AppField name="accNumber">
                      {(field) => (
                        <field.Input
                          isRequired
                          label="Account Number"
                          placeholder=""
                        />
                      )}
                    </form.AppField>
                    <form.AppField name="ifscCode">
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
                    <form.AppField name="branchName">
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
              <Button type="submit">Submit</Button>
              <Button variant="outline" type="button">
                Cancel
              </Button>
            </Field>
          </FieldGroup>
        </form>
      </Card>
    </>
  );
};

export default CreateTeachersView;
