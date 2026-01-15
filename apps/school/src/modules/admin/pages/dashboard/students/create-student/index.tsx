import { PAGE_ROUTES } from "@/config/routes";
import {
  Button,
  Card,
  Checkbox,
  CountryDropdown,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  InputGroupText,
  Label,
  SelectItem,
  useAppForm,
  useBreadCrumbs,
} from "@core/ui";
import { useEffect, useState, type ReactNode } from "react";
import SiblingInfo from "./sibling-info";
import { studentOnboardSchema, type StudentOnboardSchemaType } from "./utils";
import { AtSignIcon } from "lucide-react";
import {
  BLOOD_GROUP_ENUMS,
  CLASS_ENUMS,
  GENDER_ENUMS,
  PARENT_OCCUPATION_ENUMS,
} from "../../utils";

const DoubleFields = ({ children }: { children: ReactNode }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{children}</div>
);

const StudentsCreate = () => {
  const { updateCrumbs } = useBreadCrumbs();

  const form = useAppForm({
    defaultValues: {
      // Student Info
      usn: "",
      firstName: "",
      lastName: "",
      gender: GENDER_ENUMS[0],
      dob: new Date(),
      aadharNumber: "",
      eidNumber: "",
      correspondenceAddress: "",
      permanentAddress: "",
      class: CLASS_ENUMS[0],
      bloodGroup: BLOOD_GROUP_ENUMS[0],
      email: "",
      phoneNumber: undefined,
      religion: "",
      caste: "",
      subCaste: "",
      placeOfBirth: "",

      // Parents Info
      fatherFirstName: "",
      fatherLastName: "",
      fatherEmail: "",
      fatherPhoneNumber: undefined,
      fatherAadharNumber: "",
      fatherPan: "",
      fatherOccupation: PARENT_OCCUPATION_ENUMS[0],
      fatherHighestEducation: "",
      fatherOfficeAddress: "",

      motherFirstName: "",
      motherLastName: "",
      motherEmail: "",
      motherPhoneNumber: undefined,
      motherAadharNumber: "",
      motherPan: "",
      motherOccupation: PARENT_OCCUPATION_ENUMS[0],
      motherHighestEducation: "",
      motherOfficeAddress: "",
    } satisfies StudentOnboardSchemaType as StudentOnboardSchemaType,
    validators: {
      onSubmit: studentOnboardSchema,
    },
    onSubmit: async ({ value }) => {
      console.log("first", value);
    },
  });

  const [isAddressCloned, setIsAddressCloned] = useState<boolean>(true);

  const handleAddressCheckChange = (checked: boolean | string) => {
    setIsAddressCloned(checked === true);
  };

  const handleGenerateUSN = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
  };

  useEffect(() => {
    updateCrumbs([
      {
        text: "Students",
        url: PAGE_ROUTES.ADMIN.STUDENTS,
      },
      {
        text: "Add Student",
        url: PAGE_ROUTES.ADMIN.STUDENTS_ADD,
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
          {/** Student Information Starts */}
          <FieldSet>
            <FieldLegend>Add Student</FieldLegend>
            <FieldDescription>
              Fill the details to add a student to your institution
            </FieldDescription>
            <FieldGroup className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <FieldGroup>
                <form.AppField name="usn">
                  {(field) => (
                    <field.Input
                      label="USN"
                      description="Note: The USN format in the settings section will be used to auto
              generate the USN."
                      isRequired
                      tooltip="USN refers to Unique Student Number"
                      placeholder="26KE067"
                      endAdornment={
                        <Button onClick={handleGenerateUSN}>Generate</Button>
                      }
                    />
                  )}
                </form.AppField>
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
                      <field.Input label="Aadhar Number" placeholder="" />
                    )}
                  </form.AppField>
                  <form.AppField name="eidNumber">
                    {(field) => (
                      <field.Input
                        label="EID Number"
                        placeholder=""
                        tooltip="If Aadhaar number doesn't exist for the student"
                      />
                    )}
                  </form.AppField>
                </DoubleFields>
                <form.AppField name="correspondenceAddress">
                  {(field) => (
                    <field.Textarea label="Correspondence Address" isRequired />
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
                <FieldGroup className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <form.AppField name="class">
                    {(field) => (
                      <field.Select
                        label="Class"
                        isRequired
                        description="Section assignment will be done later"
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
                      />
                    )}
                  </form.AppField>

                  <form.AppField name="phoneNumber">
                    {(field) => (
                      <field.GroupInput
                        label="Phone Number"
                        inputAddon={<InputGroupText>+91</InputGroupText>}
                      />
                    )}
                  </form.AppField>

                  <Field>
                    <FieldLabel htmlFor="country" isRequired>
                      Nationality
                    </FieldLabel>
                    <CountryDropdown id="country" />
                  </Field>

                  <form.AppField name="religion">
                    {(field) => (
                      <field.Input label="Religion" isRequired placeholder="" />
                    )}
                  </form.AppField>

                  <form.AppField name="caste">
                    {(field) => <field.Input label="Caste" placeholder="" />}
                  </form.AppField>

                  <form.AppField name="subCaste">
                    {(field) => (
                      <field.Input label="Sub Caste" placeholder="" />
                    )}
                  </form.AppField>
                </FieldGroup>
                <form.AppField name="placeOfBirth">
                  {(field) => (
                    <field.Textarea label="Place of Birth" isRequired />
                  )}
                </form.AppField>
              </FieldGroup>
            </FieldGroup>
          </FieldSet>

          {/** Student Information End */}

          <FieldSeparator />

          {/** Parent Information Starts */}

          <FieldSet>
            <FieldLegend>Parent Information</FieldLegend>
            <FieldDescription>
              These details would be used for any communication regarding the
              student.
            </FieldDescription>
            <FieldGroup className="grid grid-cols-1 lg:grid-cols-2">
              <FieldGroup className="grid grid-cols-1">
                <DoubleFields>
                  <form.AppField name="fatherFirstName">
                    {(field) => (
                      <field.Input
                        label="Father's First Name"
                        placeholder="John"
                        isRequired
                      />
                    )}
                  </form.AppField>
                  <form.AppField name="fatherLastName">
                    {(field) => (
                      <field.Input
                        label="Father's Last Name"
                        placeholder="Doe"
                        isRequired
                      />
                    )}
                  </form.AppField>
                </DoubleFields>
                <form.AppField name="fatherEmail">
                  {(field) => (
                    <field.GroupInput
                      label="Email"
                      placeholder="father.email@gmail.com"
                      inputAddon={<AtSignIcon />}
                    />
                  )}
                </form.AppField>

                <form.AppField name="fatherPhoneNumber">
                  {(field) => (
                    <field.GroupInput
                      label="Phone Number"
                      inputAddon={<InputGroupText>+91</InputGroupText>}
                    />
                  )}
                </form.AppField>
                <DoubleFields>
                  <form.AppField name="fatherAadharNumber">
                    {(field) => <field.Input label="Father's Aadhar Number" />}
                  </form.AppField>
                  <form.AppField name="fatherPan">
                    {(field) => <field.Input label="Father's Pan Number" />}
                  </form.AppField>
                </DoubleFields>
                <DoubleFields>
                  <form.AppField name="fatherOccupation">
                    {(field) => (
                      <field.Select
                        label="Father's Occupation"
                        className="w-full"
                      >
                        {PARENT_OCCUPATION_ENUMS.map((occupation) => (
                          <SelectItem
                            key={`father_${occupation}`}
                            value={occupation}
                          >
                            {occupation}
                          </SelectItem>
                        ))}
                      </field.Select>
                    )}
                  </form.AppField>
                  <form.AppField name="fatherHighestEducation">
                    {(field) => (
                      <field.Input label="Father's Highest Education" />
                    )}
                  </form.AppField>
                </DoubleFields>
                <form.AppField name="fatherOfficeAddress">
                  {(field) => (
                    <field.Textarea label="Father's Office Address" />
                  )}
                </form.AppField>
              </FieldGroup>

              <FieldGroup className="grid grid-cols-1">
                <DoubleFields>
                  <form.AppField name="motherFirstName">
                    {(field) => (
                      <field.Input
                        label="Mother's First Name"
                        placeholder="Jane"
                        isRequired
                      />
                    )}
                  </form.AppField>
                  <form.AppField name="motherLastName">
                    {(field) => (
                      <field.Input
                        label="Mother's Last Name"
                        placeholder="Doe"
                        isRequired
                      />
                    )}
                  </form.AppField>
                </DoubleFields>
                <form.AppField name="motherEmail">
                  {(field) => (
                    <field.GroupInput
                      label="Email"
                      placeholder="mother.email@gmail.com"
                      inputAddon={<AtSignIcon />}
                    />
                  )}
                </form.AppField>

                <form.AppField name="motherPhoneNumber">
                  {(field) => (
                    <field.GroupInput
                      label="Phone Number"
                      inputAddon={<InputGroupText>+91</InputGroupText>}
                    />
                  )}
                </form.AppField>
                <DoubleFields>
                  <form.AppField name="motherAadharNumber">
                    {(field) => <field.Input label="Mother's Aadhar Number" />}
                  </form.AppField>
                  <form.AppField name="motherPan">
                    {(field) => <field.Input label="Mother's Pan Number" />}
                  </form.AppField>
                </DoubleFields>
                <DoubleFields>
                  <form.AppField name="motherOccupation">
                    {(field) => (
                      <field.Select
                        label="Mother's Occupation"
                        className="w-full"
                      >
                        {PARENT_OCCUPATION_ENUMS.map((occupation) => (
                          <SelectItem
                            key={`mother_${occupation}`}
                            value={occupation}
                          >
                            {occupation}
                          </SelectItem>
                        ))}
                      </field.Select>
                    )}
                  </form.AppField>
                  <form.AppField name="motherHighestEducation">
                    {(field) => (
                      <field.Input label="Mother's Highest Education" />
                    )}
                  </form.AppField>
                </DoubleFields>
                <form.AppField name="motherOfficeAddress">
                  {(field) => (
                    <field.Textarea label="Mother's Office Address" />
                  )}
                </form.AppField>
              </FieldGroup>
            </FieldGroup>
          </FieldSet>

          {/** Parent Information End */}

          <FieldSeparator />

          <SiblingInfo />

          <Field orientation="horizontal">
            <Button type="submit">Submit</Button>
            <Button variant="outline" type="button">
              Cancel
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </Card>
  );
};

export default StudentsCreate;
