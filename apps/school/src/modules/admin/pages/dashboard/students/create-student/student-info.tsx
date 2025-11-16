import {
  Button,
  Checkbox,
  CountryDropdown,
  DatePicker,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@core/ui";
import { AtSignIcon, Info } from "lucide-react";

interface StudentInfoProps {
  dob: Date | undefined;
  onDobChange: (_date: Date | undefined) => void;
  isAddressCloned: boolean;
  handleAddressCheckChange: (_checked: boolean) => void;
}

const StudentInfo = (props: StudentInfoProps) => {
  const { dob, onDobChange, isAddressCloned, handleAddressCheckChange } = props;
  return (
    <FieldSet>
      <FieldLegend>Add Student</FieldLegend>
      <FieldDescription>
        Fill the details to add a student to your institution
      </FieldDescription>
      <FieldGroup className="grid grid-cols-1 lg:grid-cols-2">
        <FieldGroup>
          <Field>
            <div className="flex gap-2">
              <FieldLabel htmlFor="usn" isRequired>
                USN
              </FieldLabel>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="h-3 w-3" />
                </TooltipTrigger>
                <TooltipContent>
                  USN refers to Unique Student Number
                </TooltipContent>
              </Tooltip>
            </div>
            <div className="flex gap-2">
              <Input id="usn" placeholder="26KE099" required />
              <Button>Generate</Button>
            </div>
            <FieldDescription>
              Note: The USN format in the settings section will be used to auto
              generate the USN.
            </FieldDescription>
          </Field>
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
            </Field>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field>
              <FieldLabel htmlFor="aadhar">Aadhar Number</FieldLabel>
              <Input id="aadhar" placeholder="" required />
            </Field>
            <Field>
              <div className="flex gap-2">
                <FieldLabel htmlFor="eid">EID Number</FieldLabel>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="h-3 w-3" />
                  </TooltipTrigger>
                  <TooltipContent>
                    If Aadhaar number doesn't exist for the student.
                  </TooltipContent>
                </Tooltip>
              </div>
              <Input id="eid" placeholder="" required />
            </Field>
          </div>

          <Field>
            <FieldLabel htmlFor="corr_address" isRequired>
              Correspondence Address
            </FieldLabel>
            <Textarea id="corr_address" placeholder="" required />
          </Field>
          <FieldGroup>
            <FieldLabel htmlFor="perm_address" isRequired>
              Permanent Address
            </FieldLabel>
            <Textarea
              id="perm_address"
              placeholder=""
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
          </FieldGroup>
        </FieldGroup>
        <FieldGroup>
          <FieldGroup className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field>
              <FieldLabel htmlFor="class" isRequired>
                Class
              </FieldLabel>
              <Select defaultValue="">
                <SelectTrigger id="class">
                  <SelectValue placeholder="10" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="9">9</SelectItem>
                  <SelectItem value="8">8</SelectItem>
                  <SelectItem value="7">7</SelectItem>
                  <SelectItem value="6">6</SelectItem>
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="4">4</SelectItem>
                  <SelectItem value="3">3</SelectItem>
                  <SelectItem value="2">2</SelectItem>
                  <SelectItem value="1">1</SelectItem>
                </SelectContent>
              </Select>
              <FieldDescription>
                Section assignment will be done later.
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="blood_group" isRequired>
                Blood Group
              </FieldLabel>
              <Select defaultValue="">
                <SelectTrigger id="blood_group">
                  <SelectValue placeholder="A+" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A+">A+</SelectItem>
                  <SelectItem value="A-">A-</SelectItem>
                  <SelectItem value="B+">B+</SelectItem>
                  <SelectItem value="B-">B-</SelectItem>
                  <SelectItem value="AB+">AB+</SelectItem>
                  <SelectItem value="AB-">AB-</SelectItem>
                  <SelectItem value="O+">O+</SelectItem>
                  <SelectItem value="O-">O-</SelectItem>
                </SelectContent>
              </Select>
              <FieldDescription></FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="parent_email">Email ID</FieldLabel>
              <InputGroup>
                <InputGroupInput
                  placeholder="student.email@gmail.com"
                  type="email"
                  id="parent_email"
                />
                <InputGroupAddon>
                  <AtSignIcon />
                </InputGroupAddon>
              </InputGroup>
            </Field>
            <Field>
              <FieldLabel htmlFor="parent_number">Mobile Number</FieldLabel>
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
            </Field>{" "}
            <Field>
              <FieldLabel htmlFor="country" isRequired>
                Nationality
              </FieldLabel>
              <CountryDropdown id="country" />
            </Field>
            <Field>
              <FieldLabel htmlFor="religion" isRequired>
                Religion
              </FieldLabel>
              <Input id="religion" placeholder="" required />
            </Field>
            <Field>
              <FieldLabel htmlFor="caste">Caste</FieldLabel>
              <Input id="caste" placeholder="" />
            </Field>
            <Field>
              <FieldLabel htmlFor="sub_caste">Sub Caste</FieldLabel>
              <Input id="sub_caste" placeholder="" />
            </Field>
          </FieldGroup>
          <Field>
            <FieldLabel htmlFor="place_of_birth" isRequired>
              Place of Birth
            </FieldLabel>
            <Textarea id="place_of_birth" placeholder="" required />
          </Field>
        </FieldGroup>
      </FieldGroup>
    </FieldSet>
  );
};

export default StudentInfo;
