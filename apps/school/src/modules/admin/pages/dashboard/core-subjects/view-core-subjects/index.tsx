import LinkButton from "@/components/link-buttons";
import { PAGE_ROUTES } from "@/config/routes";
import {
  Card,
  DataTable,
  If,
  SectionDescription,
  SectionHeader,
  SectionTitle,
  useApi,
  usePaginationParams,
} from "@core/ui";
import { PlusIcon } from "lucide-react";
import { CORE_SUBJECT_TABS } from "../utils";
import { API_ROUTES } from "@/config/api-routes";
import { useEffect, useState } from "react";
import { coreSubjectsColumns, type CoreSubjectType } from "./columns";
import { CoreSubjectSheet } from "./update-core-subject";

const ViewCoreSubjects = () => {
  const pagination = usePaginationParams(3);
  const { url } = API_ROUTES.ADMIN.CORE_SUBJECTS.VIEW_CORE_SUBJECTS;

  const [selectedCoreSubject, setSelectedCoreSubject] =
    useState<CoreSubjectType | null>(null);
  const [open, setOpen] = useState<boolean>(false);

  const {
    apiCall: getCoreSubjects,
    data: coreSubjects,
    loading: getCoreSubjectsLoading,
    error: getCoreSubjectsError,
  } = useApi<CoreSubjectType[]>({
    url: url(),
    loadOnMount: true,
  });

  const handleRowAction = async (id: string) => {
    setSelectedCoreSubject(
      coreSubjects?.find((coreSubject) => coreSubject.id === id) || null
    );
    setOpen(true);
  };

  useEffect(() => {
    getCoreSubjects();
  }, [getCoreSubjects]);

  return (
    <>
      <Card>
        <SectionHeader>
          <div className="flex justify-between items-center">
            <SectionTitle>Core Subjects</SectionTitle>
            <LinkButton
              to={`${PAGE_ROUTES.ADMIN.CORE_SUBJECTS}?tab=${CORE_SUBJECT_TABS.CREATE}`}
              icon={<PlusIcon />}
              label="Add Core Subject"
            />
          </div>
        </SectionHeader>
        <SectionDescription>
          All the core subjects in your institution are listed here
        </SectionDescription>
        <div className="mt-4">
          <DataTable
            columns={coreSubjectsColumns(handleRowAction)}
            data={coreSubjects || []}
            pagination={pagination}
            loading={getCoreSubjectsLoading}
            error={getCoreSubjectsError}
          />
        </div>
      </Card>
      <If test={open}>
        <CoreSubjectSheet
          selectedCoreSubject={selectedCoreSubject}
          open={open}
          onOpenChange={setOpen}
          onSuccess={() => getCoreSubjects()}
        />
      </If>
    </>
  );
};

export default ViewCoreSubjects;
