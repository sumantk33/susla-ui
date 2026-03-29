import { API_ROUTES } from "@/config/api-routes";
import { PAGE_ROUTES } from "@/config/routes";
import {
  Button,
  Card,
  DataTable,
  If,
  Label,
  SectionDescription,
  SectionHeader,
  SectionTitle,
  SelectItem,
  Spinner,
  toast,
  Typography,
  useApi,
  useAppForm,
  LinkButton,
  usePaginationParams,
} from "@core/ui";
import { PlusIcon, Star } from "lucide-react";
import { subjectsColumns, type SubjectType } from "./columns";
import {
  constructGetSubjectsPayload,
  subjectsFilterSchema,
  type SubjectsFilterSchemaType,
} from "./utils";
import { useViewSubjects } from "./use-view-subjects";
import type { CoreSubjectType } from "../../core-subjects/view-core-subjects/columns";
import type { ClassType } from "../../classes/view-classes/columns";
import type { AcademicYearType } from "../../academic-year/view-academic-years/columns";
import { useState } from "react";
import { SubjectSheet } from "./update-subjects";

const ViewSubjects = () => {
  const pagination = usePaginationParams(3);
  const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);
  const [selectedSubject, setSelectedSubject] = useState<SubjectType | null>(
    null,
  );

  const {
    coreSubjects,
    getCoreSubjectsLoading,
    getCoreSubjectsError,
    classes,
    getClassesLoading,
    getClassesError,
    academicYears,
    getAcademicYearsLoading,
    getAcademicYearsError,
    activeAcademicYear,
  } = useViewSubjects();

  const {
    apiCall: getSubjects,
    data: subjects,
    loading: getSubjectsLoading,
    error: getSubjectsError,
  } = useApi<SubjectType[], SubjectsFilterSchemaType>({
    url: API_ROUTES.ADMIN.SUBJECTS.GET_SUBJECTS.url({}),
  });

  const form = useAppForm({
    defaultValues: {
      core_subject_id: "",
      class_id: "",
      academic_year_id: activeAcademicYear?.id ?? "",
    } satisfies SubjectsFilterSchemaType as SubjectsFilterSchemaType,
    validators: { onSubmit: subjectsFilterSchema },
    onSubmit: async ({ value }) => {
      setIsFormSubmitted(false);
      const payload = constructGetSubjectsPayload(value);

      const { apiError } = await getSubjects({
        url: API_ROUTES.ADMIN.SUBJECTS.GET_SUBJECTS.url(payload),
      });
      if (apiError) {
        toast.error(apiError);
      } else {
        setIsFormSubmitted(true);
      }
    },
  });

  const handleRowAction = (id: string) => {
    setSelectedSubject(subjects?.find((subject) => subject.id === id) || null);
    setOpen(true);
  };

  const onSuccess = () => {
    getSubjects({
      url: API_ROUTES.ADMIN.SUBJECTS.GET_SUBJECTS.url(
        constructGetSubjectsPayload(form.state.values),
      ),
    });
  };

  return (
    <>
      <Card>
        <SectionHeader>
          <div className="flex justify-between items-center gap-4">
            <SectionTitle>Subjects List</SectionTitle>
            <LinkButton
              to={PAGE_ROUTES.ADMIN.SUBJECTS_CREATE}
              icon={<PlusIcon />}
              label="Add Subject"
            />
          </div>
          <SectionDescription>
            All the subjects in your institution are listed here
          </SectionDescription>
        </SectionHeader>
        <div className="mt-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              form.handleSubmit();
            }}
          >
            <div className="flex flex-row items-start gap-4 w-auto">
              <form.AppField name="core_subject_id">
                {(field) => (
                  <field.Select
                    label="Core Subject"
                    disabled={getCoreSubjectsLoading}
                    error={getCoreSubjectsError}
                    className="w-full"
                  >
                    {coreSubjects?.map((coreSubject: CoreSubjectType) => (
                      <SelectItem key={coreSubject.id} value={coreSubject.id}>
                        {coreSubject.name}
                      </SelectItem>
                    ))}
                  </field.Select>
                )}
              </form.AppField>

              <form.AppField name="class_id">
                {(field) => (
                  <field.Select
                    label="Class"
                    disabled={getClassesLoading}
                    error={getClassesError}
                    className="w-full"
                  >
                    {classes?.map((cls: ClassType) => (
                      <SelectItem key={cls.class_id} value={cls.class_id}>
                        {`${cls.name} - ${cls.division}`}
                      </SelectItem>
                    ))}
                  </field.Select>
                )}
              </form.AppField>

              <form.AppField name="academic_year_id">
                {(field) => (
                  <field.Select
                    label="Academic Year"
                    isRequired
                    disabled={getAcademicYearsLoading}
                    error={getAcademicYearsError}
                    className="w-full"
                  >
                    {academicYears?.map((academicYear: AcademicYearType) => (
                      <SelectItem key={academicYear.id} value={academicYear.id}>
                        <span className="inline-flex items-center gap-1.5">
                          {`${academicYear.start_year} - ${academicYear.end_year}`}
                          {academicYear.is_active ? (
                            <Star
                              className="size-3.5 shrink-0 fill-yellow-500 text-yellow-500"
                              aria-hidden
                            />
                          ) : null}
                        </span>
                      </SelectItem>
                    ))}
                  </field.Select>
                )}
              </form.AppField>

              <div className="flex flex-col gap-4">
                <Label className="text-white">Search</Label>
                <Button type="submit" className="w-30">
                  Search
                </Button>
              </div>
            </div>
          </form>

          <If test={getSubjectsLoading}>
            <Spinner className="size-8 mx-auto mt-8" />
          </If>
          <If test={isFormSubmitted}>
            <Typography.large className="mt-8">
              Showing subjects for the selected filters
            </Typography.large>

            <DataTable
              columns={subjectsColumns(handleRowAction)}
              data={subjects || []}
              pagination={pagination}
              loading={getSubjectsLoading}
              error={getSubjectsError}
            />
          </If>
        </div>
      </Card>

      <If test={open}>
        <SubjectSheet
          selectedSubject={selectedSubject}
          open={open}
          onOpenChange={setOpen}
          onSuccess={onSuccess}
        />
      </If>
    </>
  );
};

export default ViewSubjects;
