import { PAGE_ROUTES } from "@/config/routes";
import {
  Button,
  Card,
  Field,
  FieldGroup,
  FieldSeparator,
  useBreadCrumbs,
} from "@core/ui";
import { useEffect, useState } from "react";
import ParentInfo from "./parent-info";
import StudentInfo from "./student-info";
import SiblingInfo from "./sibling-info";

const StudentsCreate = () => {
  const { updateCrumbs } = useBreadCrumbs();

  const [dob, setDob] = useState<Date | undefined>(new Date());
  const [isAddressCloned, setIsAddressCloned] = useState<boolean>(true);

  const handleAddressCheckChange = (checked: boolean | string) => {
    setIsAddressCloned(checked === true);
  };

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
      <form>
        <FieldGroup>
          {/** Student Information */}
          <StudentInfo
            dob={dob}
            onDobChange={onDobChange}
            isAddressCloned={isAddressCloned}
            handleAddressCheckChange={handleAddressCheckChange}
          />
          <FieldSeparator />

          {/* Parental Information */}
          <ParentInfo />

          <FieldSeparator />

          {/** Siblings Information */}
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
