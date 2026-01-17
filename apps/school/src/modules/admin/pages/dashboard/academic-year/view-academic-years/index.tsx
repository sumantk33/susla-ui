import { useEffect } from "react";
import { PAGE_ROUTES } from "@/config/routes";
import {
  Card,
  DataTable,
  SectionDescription,
  SectionHeader,
  SectionTitle,
  toast,
  useApi,
  usePaginationParams,
} from "@core/ui";
import { PlusIcon } from "lucide-react";
import { ACADEMIC_YEAR_TABS } from "../utils";
import LinkButton from "@/components/link-buttons";
import { API_ROUTES } from "@/config/api-routes";
import { academicYearsColumns, type AcademicYearType } from "./columns";

const ViewAcademicYears = () => {
  const pagination = usePaginationParams(3); // TODO: Need to update the total pages

  const { url } = API_ROUTES.ADMIN.ACADEMIC_YEAR.GET_ACADEMIC_YEARS;
  const {
    apiCall: getAcademicYears,
    loading: getAcademicYearsLoading,
    error: getAcademicYearsError,
    data: academicYears,
  } = useApi<AcademicYearType[]>({
    url: url(),
    loadOnMount: true,
  });

  const {
    method: makeAcademicYearActiveMethod,
    url: makeAcademicYearActiveUrl,
  } = API_ROUTES.ADMIN.ACADEMIC_YEAR.MAKE_ACADEMIC_YEAR_ACTIVE;
  const {
    apiCall: makeAcademicYearActive,
    loading: makeAcademicYearActiveLoading,
  } = useApi({
    url: makeAcademicYearActiveUrl(""),
    method: makeAcademicYearActiveMethod,
  });

  useEffect(() => {
    getAcademicYears();
  }, [getAcademicYears]);

  const handleRowAction = async (id: string) => {
    const { apiError } = await makeAcademicYearActive({
      url: makeAcademicYearActiveUrl(id),
    });
    if (!apiError) {
      toast.success("Academic year activated successfully");
      getAcademicYears({ disableCache: true });
    } else {
      toast.error(apiError);
    }
  };

  return (
    <>
      <Card>
        <SectionHeader>
          <div className="flex justify-between items-center">
            <SectionTitle>Academic Years</SectionTitle>
            <LinkButton
              to={`${PAGE_ROUTES.ADMIN.ACADEMIC_YEAR}?tab=${ACADEMIC_YEAR_TABS.CREATE}`}
              icon={<PlusIcon />}
              label="Add Academic Year"
            />
          </div>
          <SectionDescription>
            All the academic years in your institution are listed here
          </SectionDescription>
        </SectionHeader>
        <div className="mt-4">
          <DataTable
            columns={academicYearsColumns(
              handleRowAction,
              makeAcademicYearActiveLoading
            )}
            data={academicYears || []}
            pagination={pagination}
            loading={getAcademicYearsLoading}
            error={getAcademicYearsError}
          />
        </div>
      </Card>
    </>
  );
};

export default ViewAcademicYears;
