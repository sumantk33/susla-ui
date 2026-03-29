import {
  AlertDialog,
  AlertDialogTitle,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTrigger,
  FieldGroup,
  LoadingButton,
  SelectItem,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  toast,
  useApi,
  useAppForm,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
  Button,
} from "@core/ui";
import type { SubjectType } from "../columns";
import { API_ROUTES } from "@/config/api-routes";
import { Star, Trash2Icon } from "lucide-react";
import {
  subjectOnboardSchema,
  type SubjectOnboardSchemaType,
} from "../../create-subject/utils";
import { useCreateSubject } from "../../create-subject/use-create-subject";
import type { CoreSubjectType } from "../../../core-subjects/view-core-subjects/columns";
import type { ClassType } from "../../../classes/view-classes/columns";
import { SECTION_ENUMS } from "../../../utils";
import type { AcademicYearType } from "../../../academic-year/view-academic-years/columns";
import type { TeacherType } from "../../../teachers/create-teachers/utils";

export const SubjectSheet = ({
  selectedSubject,
  open,
  onOpenChange,
  onSuccess,
}: {
  selectedSubject: SubjectType | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}) => {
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
    teachers,
    getTeachersLoading,
    getTeachersError,
  } = useCreateSubject();

  const { method, url } = API_ROUTES.ADMIN.SUBJECTS.UPDATE_SUBJECT;
  const { method: deleteMethod, url: deleteUrl } =
    API_ROUTES.ADMIN.SUBJECTS.DELETE_SUBJECT;

  const { apiCall: updateSubject, loading: updateSubjectLoading } = useApi<
    undefined,
    SubjectOnboardSchemaType
  >({
    url: url(selectedSubject?.id ?? ""),
    method: method,
  });

  const { apiCall: deleteSubject, loading: deleteSubjectLoading } = useApi({
    url: deleteUrl(selectedSubject?.id ?? ""),
    method: deleteMethod,
  });

  const form = useAppForm({
    defaultValues: {
      core_subject_id: selectedSubject?.core_subject_id ?? "",
      class_id: selectedSubject?.class_id ?? "",
      section: selectedSubject?.section ?? "",
      academic_year_id: selectedSubject?.academic_year_id ?? "",
      teacher_in_charge_id: selectedSubject?.teacher_in_charge_id ?? "",
      total_students_enrolled: selectedSubject?.total_students_enrolled ?? 0,
    } satisfies SubjectOnboardSchemaType as SubjectOnboardSchemaType,
    validators: { onSubmit: subjectOnboardSchema },
    onSubmit: async ({ value }) => {
      const payload = {
        core_subject_id: value.core_subject_id,
        class_id: value.class_id,
        section: value.section,
        academic_year_id: value.academic_year_id,
        teacher_in_charge_id: value.teacher_in_charge_id,
        total_students_enrolled: value.total_students_enrolled,
      };

      const { apiError } = await updateSubject({
        body: payload,
      });
      if (!apiError) {
        toast.success("Subject updated successfully");
        onSuccess();
        onOpenChange(false);
      }
    },
  });

  const handleDelete = async () => {
    const { apiError } = await deleteSubject();
    if (!apiError) {
      toast.success("Subject deleted successfully");
      onSuccess();
      onOpenChange(false);
    }
  };

  if (!selectedSubject) return;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="min-w-150">
        <SheetHeader>
          <SheetTitle>Subject Details</SheetTitle>
          <SheetDescription>
            View and manage subject information for{" "}
            {selectedSubject?.core_subject_name} {selectedSubject?.class_name}{" "}
            {selectedSubject?.section}.
          </SheetDescription>
        </SheetHeader>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              type="button"
              variant="destructive"
              className=" ml-auto mr-4"
            >
              <Trash2Icon />
              Delete
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>
                Are you sure you want to delete this subject?
              </AlertDialogTitle>
              <AlertDialogDescription>
                This will delete the subject and all the data associated with
                it.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction asChild>
                <LoadingButton
                  type="button"
                  variant="destructive"
                  onClick={handleDelete}
                  loading={deleteSubjectLoading}
                >
                  Confirm
                </LoadingButton>
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
          className="flex-1 overflow-y-auto px-4"
        >
          <FieldGroup className="grid grid-cols-1 gap-4">
            <form.AppField name="core_subject_id">
              {(field) => (
                <field.Select
                  label="Core Subject"
                  isRequired
                  className="w-full"
                  disabled={getCoreSubjectsLoading}
                  error={getCoreSubjectsError}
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
                  isRequired
                  className="w-full"
                  disabled={getClassesLoading}
                  error={getClassesError}
                >
                  {classes?.map((cls: ClassType) => (
                    <SelectItem key={cls.class_id} value={cls.class_id}>
                      {cls.name}
                    </SelectItem>
                  ))}
                </field.Select>
              )}
            </form.AppField>
            <form.AppField name="section">
              {(field) => (
                <field.Select
                  label="Section"
                  isRequired
                  className="w-full"
                  disabled={getClassesLoading}
                  error={getClassesError}
                >
                  {SECTION_ENUMS.map((section) => (
                    <SelectItem key={section} value={section}>
                      {section}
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
                  className="w-full"
                  disabled={getAcademicYearsLoading}
                  error={getAcademicYearsError}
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
            <form.AppField name="teacher_in_charge_id">
              {(field) => (
                <field.Select
                  label="Teacher in Charge"
                  isRequired
                  className="w-full"
                  disabled={getTeachersLoading}
                  error={getTeachersError}
                >
                  {teachers?.map((teacher: TeacherType) => (
                    <SelectItem key={teacher.user_id} value={teacher.user_id}>
                      {teacher.first_name} {teacher.last_name}
                    </SelectItem>
                  ))}
                </field.Select>
              )}
            </form.AppField>
            <form.AppField name="total_students_enrolled">
              {(field) => (
                <field.Input
                  label="Total Students Enrolled"
                  isRequired
                  type="number"
                />
              )}
            </form.AppField>
          </FieldGroup>
        </form>
        <SheetFooter>
          <LoadingButton
            type="submit"
            onClick={() => form.handleSubmit()}
            loading={updateSubjectLoading}
          >
            Update
          </LoadingButton>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
