import { useSearchParams } from "react-router-dom";
import { CORE_SUBJECT_TABS } from "./utils";
import CreateCoreSubject from "./create-core-subject";
import ViewCoreSubjects from "./view-core-subjects";

const CoreSubjectsView = () => {
  const [searchParams] = useSearchParams();
  const tab = searchParams.get("tab");

  if (tab === CORE_SUBJECT_TABS.CREATE) {
    return <CreateCoreSubject />;
  }

  return <ViewCoreSubjects />;
};

export default CoreSubjectsView;
