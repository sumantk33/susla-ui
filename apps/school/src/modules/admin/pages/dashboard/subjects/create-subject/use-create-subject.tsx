import { API_ROUTES } from "@/config/api-routes";
import { useApi, type PaginatedResponse } from "@core/ui";
import type { CoreSubjectType } from "../../core-subjects/view-core-subjects/columns";
import { useEffect } from "react";
import type { ClassType } from "../../classes/view-classes/columns";
import type { AcademicYearType } from "../../academic-year/view-academic-years/columns";
import type { SubjectOnboardSchemaType } from "./utils";
import type { TeacherType } from "../../teachers/create-teachers/utils";

const useCreateSubject = () => {
  const {
    apiCall: getCoreSubjects,
    data: coreSubjects,
    loading: getCoreSubjectsLoading,
    error: getCoreSubjectsError,
  } = useApi<CoreSubjectType[]>({
    url: API_ROUTES.ADMIN.CORE_SUBJECTS.VIEW_CORE_SUBJECTS.url(),
    method: API_ROUTES.ADMIN.CORE_SUBJECTS.VIEW_CORE_SUBJECTS.method,
    loadOnMount: true,
  });

  const {
    apiCall: getClasses,
    data: classes,
    loading: getClassesLoading,
    error: getClassesError,
  } = useApi<ClassType[]>({
    url: API_ROUTES.CLASSES.GET_CLASSES.url(),
    method: API_ROUTES.CLASSES.GET_CLASSES.method,
    loadOnMount: true,
  });

  const {
    apiCall: getAcademicYears,
    data: academicYears,
    loading: getAcademicYearsLoading,
    error: getAcademicYearsError,
  } = useApi<AcademicYearType[]>({
    url: API_ROUTES.ADMIN.ACADEMIC_YEAR.GET_ACADEMIC_YEARS.url(),
    method: API_ROUTES.ADMIN.ACADEMIC_YEAR.GET_ACADEMIC_YEARS.method,
    loadOnMount: true,
  });

  const {
    apiCall: getTeachers,
    data: teachersPaginatedResponse,
    loading: getTeachersLoading,
    error: getTeachersError,
  } = useApi<PaginatedResponse<TeacherType[], "teachers">>({
    url: API_ROUTES.ADMIN.TEACHERS.GET_TEACHERS.url(),
    method: API_ROUTES.ADMIN.TEACHERS.GET_TEACHERS.method,
    loadOnMount: true,
  });

  const {
    apiCall: createSubject,
    loading: createSubjectLoading,
    error: createSubjectError,
  } = useApi<undefined, SubjectOnboardSchemaType>({
    url: API_ROUTES.ADMIN.SUBJECTS.CREATE_SUBJECT.url(),
    method: API_ROUTES.ADMIN.SUBJECTS.CREATE_SUBJECT.method,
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

  useEffect(() => {
    getTeachers();
  }, [getTeachers]);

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
      (academicYear) => academicYear.is_active,
    ),

    // Teachers
    teachers: teachersPaginatedResponse?.teachers ?? [],
    getTeachersLoading,
    getTeachersError,

    // Create Subject
    createSubject,
    createSubjectLoading,
    createSubjectError,
  };
};

export { useCreateSubject };
