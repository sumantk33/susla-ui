import { useSearchParams } from "react-router-dom";
import CreateAcademicYear from "./create-academic-year";
import { ACADEMIC_YEAR_TABS } from "./utils";
import ViewAcademicYears from "./view-academic-years";

const AcademicYear = () => {
  const [searchParams] = useSearchParams();
  const tab = searchParams.get("tab");

  if (tab === ACADEMIC_YEAR_TABS.CREATE) {
    return <CreateAcademicYear />;
  }

  return <ViewAcademicYears />;
};

export default AcademicYear;
