import { Card, SectionHeader, SectionTitle } from "@core/ui";
import { useSearchParams } from "react-router-dom";
import CreateSubject from "./create-subject";
import { SUBJECT_TABS } from "./utils";

const SubjectsView = () => {
  const [searchParams] = useSearchParams();
  const tab = searchParams.get("tab");

  if (tab === SUBJECT_TABS.CREATE) {
    return <CreateSubject />;
  }

  return (
    <Card>
      <SectionHeader>
        <SectionTitle>Subjects</SectionTitle>
      </SectionHeader>
    </Card>
  );
};

export default SubjectsView;
