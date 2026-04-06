import { API_ROUTES } from "@/config/api-routes";
import { useApi } from "@core/ui";
import { useEffect } from "react";
import type { AcademicYearType } from "../academic-year/view-academic-years/columns";

const CreateExam = () => {
  const { url: getActiveAcademicYearUrl } =
    API_ROUTES.ADMIN.ACADEMIC_YEAR.GET_ACTIVE_ACADEMIC_YEAR;

  const { apiCall: getActiveAcademicYear } = useApi<AcademicYearType>({
    url: getActiveAcademicYearUrl(),
  });

  useEffect(() => {
    getActiveAcademicYear();
  }, [getActiveAcademicYear]);

  return <div>CreateExam</div>;
};

export default CreateExam;
