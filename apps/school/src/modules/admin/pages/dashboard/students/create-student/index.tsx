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
  If,
  Input,
  InputGroupText,
  Label,
  LoadingButton,
  SelectItem,
  toast,
  Typography,
  useApi,
  useAppForm,
  useBreadCrumbs,
  LinkButton,
} from "@core/ui";
import { useEffect, useState, type ReactNode } from "react";
import {
  studentOnboardSchema,
  type StudentOnboardSchemaType,
  type CreateStudentPayload,
  type SiblingInfo,
} from "./utils";
import { ArrowLeftIcon, AtSignIcon, CircleMinus, PlusIcon } from "lucide-react";
import {
  BLOOD_GROUP_ENUMS,
  CLASS_ENUMS,
  GENDER_ENUMS,
  PARENT_OCCUPATION_ENUMS,
} from "../../utils";
import { useDashboard } from "@/hooks/use-dashboard";
import { API_ROUTES } from "@/config/api-routes";
import { USER_TYPES } from "../../config";

const DoubleFields = ({ children }: { children: ReactNode }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{children}</div>
);

const SIBLING_ORDINALS = [
  "First",
  "Second",
  "Third",
  "Fourth",
  "Fifth",
  "Sixth",
  "Seventh",
  "Eighth",
  "Ninth",
  "Tenth",
];
const getSiblingLabel = (index: number) =>
  SIBLING_ORDINALS[index] ?? `${index + 1}th`;

const StudentsCreate = () => {
  const { updateCrumbs } = useBreadCrumbs();

  const { orgName } = useDashboard();
  const [country, setCountry] = useState<string>("India");
  const [siblings, setSiblings] = useState<SiblingInfo[]>([
    {
      full_name: "",
      usn: "",
    },
  ]);
  const [isAddressCloned, setIsAddressCloned] = useState<boolean>(true);

  const { method, url } = API_ROUTES.ADMIN.STUDENTS.CREATE_STUDENT;

  const {
    apiCall: createStudent,
    loading: createStudentLoading,
    error: createStudentError,
  } = useApi<undefined, CreateStudentPayload>({
    url: url(),
    method: method,
  });

  const handleSubmit = async (value: StudentOnboardSchemaType) => {
    const {
      firstName: _firstName,
      lastName: _lastName,
      fatherFirstName: _fatherFirstName,
      fatherLastName: _fatherLastName,
      motherFirstName: _motherFirstName,
      motherLastName: _motherLastName,
    } = value;
    const firstName = _firstName.trim();
    const lastName = _lastName.trim();

    const fatherFirstName = _fatherFirstName.trim();
    const fatherLastName = _fatherLastName.trim();
    const motherFirstName = _motherFirstName.trim();
    const motherLastName = _motherLastName.trim();

    const siblingsPayload =
      siblings.length === 1 &&
      siblings[0].full_name === "" &&
      siblings[0].usn === ""
        ? []
        : siblings;

    const payload: CreateStudentPayload = {
      email: value.email,
      user_type: USER_TYPES.STUDENT,
      student: {
        usn: value.usn,
        first_name: firstName,
        last_name: lastName,
        class_of_admission: value.class,
        dob: value.dob.toISOString().split("T")[0],
        gender: value.gender,
        aadhar_no: value.aadharNumber,
        eid_no: value.eidNumber,
        mobile_no: value.phoneNumber ?? "",
        correspondence_address: value.correspondenceAddress,
        permanent_address: value.permanentAddress,
        blood_group: value.bloodGroup,
        nationality: country || "",
      },
      father: {
        first_name: fatherFirstName,
        last_name: fatherLastName,
        phone_no: value.fatherPhoneNumber ?? "",
        aadhar_no: value.fatherAadharNumber ?? "",
        occupation: value.fatherOccupation,
        office_address: value.fatherOfficeAddress,
        highest_education: value.fatherHighestEducation,
        pan: value.fatherPan,
      },
      mother: {
        first_name: motherFirstName,
        last_name: motherLastName,
        phone_no: value.motherPhoneNumber ?? "",
        aadhar_no: value.motherAadharNumber ?? "",
        occupation: value.motherOccupation,
        office_address: value.motherOfficeAddress,
        highest_education: value.motherHighestEducation,
        pan: value.motherPan,
      },
      siblings: siblingsPayload,
    };
    const { apiError } = await createStudent({ body: payload });
    if (!apiError) {
      toast.success("Student created successfully");
    }
  };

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
      phoneNumber: "",
      religion: "",
      caste: "",
      subCaste: "",
      placeOfBirth: "",

      // Parents Info
      fatherFirstName: "",
      fatherLastName: "",
      fatherEmail: "",
      fatherPhoneNumber: "",
      fatherAadharNumber: "",
      fatherPan: "",
      fatherOccupation: PARENT_OCCUPATION_ENUMS[0],
      fatherHighestEducation: "",
      fatherOfficeAddress: "",

      motherFirstName: "",
      motherLastName: "",
      motherEmail: "",
      motherPhoneNumber: "",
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
      await handleSubmit(value);
    },
    listeners: {
      onChange: ({ formApi, fieldApi }) => {
        if (fieldApi.name === "correspondenceAddress" && isAddressCloned) {
          formApi.setFieldValue("permanentAddress", fieldApi.getValue());
        }

        if (
          fieldApi.name === "phoneNumber" ||
          fieldApi.name === "fatherPhoneNumber" ||
          fieldApi.name === "motherPhoneNumber"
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
        form.getFieldValue("correspondenceAddress"),
      );
    }
  };

  const handleGenerateUSN = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const year = new Date().getFullYear();
    const randomNumber = Math.floor(Math.random() * 1000) + 1;
    const usn = `${orgName.toUpperCase()}-${year}-${randomNumber}`;
    form.setFieldValue("usn", usn);
  };

  const handleCountrySelection = (_country: string) => {
    setCountry(_country);
  };

  const handleAddSibling = () => {
    setSiblings((prev) => [...prev, { full_name: "", usn: "" }]);
  };

  const handleRemoveSibling = (index: number) => {
    setSiblings((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSiblingNameChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) => {
    setSiblings((prev) =>
      prev.map((sibling, i) =>
        i === index ? { ...sibling, full_name: e.target.value } : sibling,
      ),
    );
  };

  const handleSiblingUSNChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) => {
    setSiblings((prev) =>
      prev.map((sibling, i) =>
        i === index ? { ...sibling, usn: e.target.value } : sibling,
      ),
    );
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
    <>
      <LinkButton
        to={PAGE_ROUTES.ADMIN.STUDENTS}
        icon={<ArrowLeftIcon />}
        label="Back to Students"
        className="mb-2"
      />
      <Card className="mb-8">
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
                      <field.Textarea
                        label="Correspondence Address"
                        isRequired
                      />
                    )}
                  </form.AppField>

                  <form.AppField name="permanentAddress">
                    {(field) => (
                      <>
                        <field.Textarea
                          label="Permanent Address"
                          isRequired
                          disabled={isAddressCloned}
                        />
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
                          isRequired
                        />
                      )}
                    </form.AppField>

                    <form.AppField name="phoneNumber">
                      {(field) => (
                        <field.GroupInput
                          label="Phone Number"
                          inputAddon={<InputGroupText>+91</InputGroupText>}
                          isRequired
                          tooltip="This number will be used for any future communication about the student"
                        />
                      )}
                    </form.AppField>

                    <Field>
                      <FieldLabel htmlFor="country" isRequired>
                        Nationality
                      </FieldLabel>
                      <CountryDropdown
                        onCountrySelection={handleCountrySelection}
                        id="country"
                      />
                    </Field>

                    <form.AppField name="religion">
                      {(field) => (
                        <field.Input
                          label="Religion"
                          isRequired
                          placeholder=""
                        />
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
                        isRequired
                        inputAddon={<InputGroupText>+91</InputGroupText>}
                      />
                    )}
                  </form.AppField>
                  <DoubleFields>
                    <form.AppField name="fatherAadharNumber">
                      {(field) => (
                        <field.Input label="Father's Aadhar Number" />
                      )}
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
                        isRequired
                      />
                    )}
                  </form.AppField>
                  <DoubleFields>
                    <form.AppField name="motherAadharNumber">
                      {(field) => (
                        <field.Input label="Mother's Aadhar Number" />
                      )}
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

            <FieldSet>
              <div className="flex items-center justify-between">
                <FieldLegend>Sibling Information</FieldLegend>
                <Button
                  variant="outline"
                  type="button"
                  onClick={handleAddSibling}
                  disabled={siblings.length >= 10}
                >
                  {siblings.length >= 10 ? (
                    "Maximum siblings reached"
                  ) : (
                    <>
                      <PlusIcon />
                      Add Sibling
                    </>
                  )}
                </Button>
              </div>
              <FieldDescription>
                Add these details if the siblings of this students are active
                students of the school.
              </FieldDescription>
              <FieldGroup className="grid grid-cols-1 lg:grid-cols-2">
                {siblings.map((sibling, index) => (
                  <FieldGroup
                    className="grid grid-cols-1 md:grid-cols-9 gap-4"
                    key={`${sibling}-index`}
                  >
                    <Field className="col-span-full md:col-span-4">
                      <FieldLabel id={`${index}-sibling-name`}>
                        {getSiblingLabel(index)} Sibling's Name
                      </FieldLabel>
                      <Input
                        onChange={(e) => handleSiblingNameChange(e, index)}
                        id={`${index}-sibling-name`}
                        placeholder=""
                        value={sibling.full_name}
                      />
                    </Field>
                    <Field className="col-span-full md:col-span-4">
                      <FieldLabel id={`${index}-sibling-usn`}>
                        {getSiblingLabel(index)} Sibling's USN
                      </FieldLabel>
                      <Input
                        onChange={(e) => handleSiblingUSNChange(e, index)}
                        id={`${index}-sibling-usn`}
                        placeholder=""
                        value={sibling.usn}
                      />
                    </Field>
                    <Button
                      variant="outline"
                      type="button"
                      className="col-span-full md:col-span-1  mt-auto"
                      onClick={() => handleRemoveSibling(index)}
                    >
                      <CircleMinus className="text-destructive" />
                    </Button>
                  </FieldGroup>
                ))}
              </FieldGroup>
            </FieldSet>

            <Field orientation="horizontal">
              <LoadingButton type="submit" loading={createStudentLoading}>
                Submit
              </LoadingButton>
              <Button variant="outline" type="button">
                Cancel
              </Button>
            </Field>
          </FieldGroup>
          <If test={!!createStudentError}>
            <Typography.error className="mt-2">
              {createStudentError}
            </Typography.error>
          </If>
        </form>
      </Card>
    </>
  );
};

export default StudentsCreate;
