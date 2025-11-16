import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  Input,
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  FieldDescription,
  InputGroupText,
  Textarea,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@core/ui";
import { AtSignIcon } from "lucide-react";

const OccupationSelector = ({ id }: { id: string }) => {
  return (
    <Select defaultValue="">
      <SelectTrigger id={id}>
        <SelectValue placeholder="Self Employed" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="Agriculture (Farmer)">
          Agriculture (Farmer)
        </SelectItem>
        <SelectItem value="Private Job">Private Job</SelectItem>
        <SelectItem value="State Govt Employee">State Govt Employee</SelectItem>
        <SelectItem value="Central Govt Employee">
          Central Govt Employee
        </SelectItem>
        <SelectItem value="PSU Employee">PSU Employee</SelectItem>
        <SelectItem value="Laborer">Laborer</SelectItem>
        <SelectItem value="Self Employed">Self Employed</SelectItem>
        <SelectItem value="Others">Others</SelectItem>
      </SelectContent>
    </Select>
  );
};

const ParentInfo = () => {
  return (
    <FieldSet>
      <FieldLegend>Parent Information</FieldLegend>
      <FieldDescription>
        These details would be used for any communication regarding the student.
      </FieldDescription>
      <FieldGroup className="grid grid-cols-1 lg:grid-cols-2">
        {/** Father's Information */}
        <FieldGroup className="grid grid-cols-1">
          <FieldGroup className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field>
              <FieldLabel htmlFor="father_first_name" isRequired>
                Father's First Name
              </FieldLabel>
              <Input id="father_first_name" placeholder="John" required />
            </Field>
            <Field>
              <FieldLabel htmlFor="father_last_name" isRequired>
                Father's Last Name
              </FieldLabel>
              <Input id="father_last_name" placeholder="Doe" required />
            </Field>
          </FieldGroup>
          <Field>
            <FieldLabel htmlFor="father_email">Father's Email ID</FieldLabel>
            <InputGroup>
              <InputGroupInput
                placeholder="father.email@gmail.com"
                type="email"
                id="father_email"
              />
              <InputGroupAddon>
                <AtSignIcon />
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <Field>
            <FieldLabel htmlFor="father_number" isRequired>
              Father's Mobile Number
            </FieldLabel>
            <InputGroup>
              <InputGroupInput
                type="number"
                id="father_number"
                placeholder=""
                className="pl-1!"
              />
              <InputGroupAddon>
                <InputGroupText>+91</InputGroupText>
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <FieldGroup className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field>
              <FieldLabel htmlFor="father_aadhar_no">
                Father's Aadhar Number
              </FieldLabel>
              <Input id="father_aadhar_no" placeholder="" />
            </Field>
            <Field>
              <FieldLabel htmlFor="father_pan_no">
                Father's Pan Number
              </FieldLabel>
              <Input id="father_pan_no" placeholder="" />
            </Field>
          </FieldGroup>
          <FieldGroup className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field>
              <FieldLabel htmlFor="father_occupation">
                Father's Occupation
              </FieldLabel>
              <OccupationSelector id="father_occupation" />
            </Field>
            <Field>
              <FieldLabel htmlFor="father_highest_education">
                Father's Highest Education
              </FieldLabel>
              <Input id="father_highest_education" placeholder="" />
            </Field>
          </FieldGroup>
          <Field>
            <FieldLabel htmlFor="father_office_address">
              Father's Office Address
            </FieldLabel>
            <Textarea id="father_office_address" placeholder="" />
          </Field>
        </FieldGroup>

        {/** Mother's Information */}
        <FieldGroup className="grid grid-cols-1">
          <FieldGroup className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field>
              <FieldLabel htmlFor="mother_first_name" isRequired>
                Mother's First Name
              </FieldLabel>
              <Input id="mother_first_name" placeholder="Jane" required />
            </Field>
            <Field>
              <FieldLabel htmlFor="mother_last_name" isRequired>
                Mother's Last Name
              </FieldLabel>
              <Input id="mother_last_name" placeholder="Doe" required />
            </Field>
          </FieldGroup>
          <Field>
            <FieldLabel htmlFor="mother_email">Mother's Email ID</FieldLabel>
            <InputGroup>
              <InputGroupInput
                placeholder="mother.email@gmail.com"
                type="email"
                id="mother_email"
              />
              <InputGroupAddon>
                <AtSignIcon />
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <Field>
            <FieldLabel htmlFor="mother_number" isRequired>
              Mother's Mobile Number
            </FieldLabel>
            <InputGroup>
              <InputGroupInput
                type="number"
                id="mother_number"
                placeholder=""
                className="pl-1!"
              />
              <InputGroupAddon>
                <InputGroupText>+91</InputGroupText>
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <FieldGroup className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field>
              <FieldLabel htmlFor="mother_aadhar_no">
                Mother's Aadhar Number
              </FieldLabel>
              <Input id="mother_aadhar_no" placeholder="" />
            </Field>
            <Field>
              <FieldLabel htmlFor="mother_pan_no">
                Mother's Pan Number
              </FieldLabel>
              <Input id="mother_pan_no" placeholder="" />
            </Field>
          </FieldGroup>
          <FieldGroup className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field>
              <FieldLabel htmlFor="mother_occupation">
                Mother's Occupation
              </FieldLabel>
              <OccupationSelector id="mother_occupation" />
            </Field>
            <Field>
              <FieldLabel htmlFor="mother_highest_education">
                Mother's Highest Education
              </FieldLabel>
              <Input id="mother_highest_education" placeholder="" />
            </Field>
          </FieldGroup>
          <Field>
            <FieldLabel htmlFor="mother_office_address">
              Mother's Office Address
            </FieldLabel>
            <Textarea id="mother_office_address" placeholder="" />
          </Field>
        </FieldGroup>
      </FieldGroup>
    </FieldSet>
  );
};

export default ParentInfo;
