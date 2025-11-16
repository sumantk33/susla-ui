import { PAGE_ROUTES } from "@/config/routes";
import {
  Button,
  Card,
  DatePicker,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  useBreadCrumbs,
} from "@core/ui";
import { AtSignIcon } from "lucide-react";
import { useEffect, useState } from "react";

const StudentsCreate = () => {
  const { updateCrumbs } = useBreadCrumbs();

  const [dob, setDob] = useState<Date | undefined>(new Date());

  const onDobChange = (_dob: Date | undefined) => {
    setDob(_dob);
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
      <form className="max-w-2xl">
        <FieldGroup>
          <FieldSet>
            <FieldLegend>Add Student</FieldLegend>
            <FieldDescription>
              Fill the details to add a student to your institution
            </FieldDescription>
            <FieldGroup>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field>
                  <FieldLabel htmlFor="first-name" isRequired>
                    First Name
                  </FieldLabel>
                  <Input id="first-name" placeholder="Anamadheya" required />
                </Field>
                <Field>
                  <FieldLabel htmlFor="second-name" isRequired>
                    Second Name
                  </FieldLabel>
                  <Input id="second-name" placeholder="Ashok Kumar" required />
                </Field>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field>
                  <FieldLabel htmlFor="dob" isRequired>
                    Date of birth
                  </FieldLabel>
                  <DatePicker id="dob" date={dob} onChange={onDobChange} />
                  <FieldDescription></FieldDescription>
                </Field>
                <Field>
                  <FieldLabel htmlFor="gender" isRequired>
                    Gender
                  </FieldLabel>
                  <Select defaultValue="">
                    <SelectTrigger id="gender">
                      <SelectValue placeholder="Male" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                      <SelectItem value="Prefer not to say">
                        Prefer not to say
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FieldDescription></FieldDescription>
                </Field>
              </div>
            </FieldGroup>
          </FieldSet>
          <FieldSeparator />
          <FieldSet>
            <FieldLegend>Parent Information</FieldLegend>
            <FieldDescription>
              These details would be used for any communication regarding the
              student.
            </FieldDescription>
          </FieldSet>
          <FieldSet>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="parent_name" isRequired>
                  Parent Name
                </FieldLabel>
                <Input id="parent_name" placeholder="John Doe" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="parent_email">Email ID</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    placeholder="parent.email@gmail.com"
                    type="email"
                    id="parent_email"
                  />
                  <InputGroupAddon>
                    <AtSignIcon />
                  </InputGroupAddon>
                </InputGroup>
              </Field>
              <Field>
                <FieldLabel htmlFor="parent_number" isRequired>
                  Mobile Number
                </FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    type="number"
                    placeholder=""
                    className="pl-1!"
                  />
                  <InputGroupAddon>
                    <InputGroupText>+91</InputGroupText>
                  </InputGroupAddon>
                </InputGroup>
              </Field>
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
  );
};

export default StudentsCreate;
