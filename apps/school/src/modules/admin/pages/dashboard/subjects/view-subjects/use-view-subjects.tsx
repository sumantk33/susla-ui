import { API_ROUTES } from "@/config/api-routes";
import { useApi } from "@core/ui";
import { useEffect } from "react";
import type { CoreSubjectType } from "../../core-subjects/view-core-subjects/columns";
import type { ClassType } from "../../classes/view-classes/columns";
import type { AcademicYearType } from "../../academic-year/view-academic-years/columns";

export const useViewSubjects = () => {
  const {
    apiCall: getCoreSubjects,
    data: coreSubjects,
    loading: getCoreSubjectsLoading,
    error: getCoreSubjectsError,
  } = useApi<CoreSubjectType[]>({
    url: API_ROUTES.ADMIN.CORE_SUBJECTS.VIEW_CORE_SUBJECTS.url(),
    loadOnMount: true,
  });

  const {
    apiCall: getClasses,
    data: classes,
    loading: getClassesLoading,
    error: getClassesError,
  } = useApi<ClassType[]>({
    url: API_ROUTES.ADMIN.CLASSES.GET_CLASSES.url(),
    loadOnMount: true,
  });

  const {
    apiCall: getAcademicYears,
    data: academicYears,
    loading: getAcademicYearsLoading,
    error: getAcademicYearsError,
  } = useApi<AcademicYearType[]>({
    url: API_ROUTES.ADMIN.ACADEMIC_YEAR.GET_ACADEMIC_YEARS.url(),
    loadOnMount: true,
  });

  useEffect(() => {
    getCoreSubjects();
  }, [getCoreSubjects]);

  useEffect(() => {
    getClasses();
  }, [getClasses]);

  useEffect(() => {
    getAcademicYears();
  }, [getAcademicYears]);

  return {
    // Core Subjects
    coreSubjects,
    getCoreSubjectsLoading,
    getCoreSubjectsError,

    // Classes
    classes,
    getClassesLoading,
    getClassesError,

    // Academic Years
    academicYears,
    getAcademicYearsLoading,
    getAcademicYearsError,
    activeAcademicYear: academicYears?.find(
      (academicYear) => academicYear.is_active
    ),
  };
};
