import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  Input,
} from "@core/ui";

const SiblingInfo = () => {
  return (
    <FieldSet>
      <FieldLegend>Sibling Information</FieldLegend>
      <FieldDescription>
        Add these details if the siblings of this students are active students
        of the school.
      </FieldDescription>
      <FieldGroup className="grid grid-cols-1 lg:grid-cols-2">
        <FieldGroup className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field>
            <FieldLabel htmlFor="1st_sibling_name">
              First Sibling's Name
            </FieldLabel>
            <Input id="1st_sibling_name" placeholder="" />
          </Field>
          <Field>
            <FieldLabel htmlFor="1st_sibling_usn">
              First Sibling's USN
            </FieldLabel>
            <Input id="1st_sibling_usn" placeholder="" />
          </Field>
        </FieldGroup>
        <FieldGroup className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field>
            <FieldLabel htmlFor="2nd_sibling_name">
              Second Sibling's Name
            </FieldLabel>
            <Input id="2nd_sibling_name" placeholder="" />
          </Field>
          <Field>
            <FieldLabel htmlFor="2nd_sibling_usn">
              Second Sibling's USN
            </FieldLabel>
            <Input id="2nd_sibling_usn" placeholder="Doe" />
          </Field>
        </FieldGroup>
      </FieldGroup>
    </FieldSet>
  );
};

export default SiblingInfo;
