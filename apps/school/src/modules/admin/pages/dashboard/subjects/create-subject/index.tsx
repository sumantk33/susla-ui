import { PAGE_ROUTES } from "@/config/routes";
import {
  Button,
  Card,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLegend,
  FieldSet,
  If,
  LoadingButton,
  SelectItem,
  toast,
  Typography,
  LinkButton,
  useAppForm,
} from "@core/ui";
import { ArrowLeftIcon, Star } from "lucide-react";
import {
  filterClassesAndSections,
  subjectOnboardSchema,
  type SubjectOnboardSchemaType,
} from "./utils";
import type { CoreSubjectType } from "../../core-subjects/view-core-subjects/columns";
import { useCreateSubject } from "./use-create-subject";
import type { ClassType } from "../../classes/view-classes/columns";
import type { AcademicYearType } from "../../academic-year/view-academic-years/columns";
import type { TeacherType } from "../../teachers/create-teachers/utils";

const CreateSubject = () => {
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
    createSubject,
    createSubjectLoading,
    createSubjectError,
    activeAcademicYear,
  } = useCreateSubject();

  const { classes: filteredClasses, sections: filteredSections } =
    filterClassesAndSections(classes ?? []);

  const form = useAppForm({
    defaultValues: {
      core_subject_id: "",
      class_id: "",
      section: "",
      academic_year_id: activeAcademicYear?.id ?? "",
      teacher_in_charge_id: "",
      total_students_enrolled: 0,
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
      const { apiError } = await createSubject({ body: payload });
      if (!apiError) {
        toast.success("Subject created successfully");
        form.reset();
      } else {
        toast.error("Failed to create subject");
      }
    },
  });

  return (
    <>
      <LinkButton
        to={PAGE_ROUTES.ADMIN.SUBJECTS}
        icon={<ArrowLeftIcon />}
        label="Back to Subjects List"
        className="mb-2"
      />
      <Card>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
        >
          <FieldGroup>
            <FieldSet>
              <FieldLegend>Add Subject</FieldLegend>
              <FieldDescription>
                Fill the details to add a subject
              </FieldDescription>
              <FieldGroup className="grid grid-cols-2 gap-4">
                <FieldGroup>
                  <FieldGroup className="grid grid-cols-1 gap-4 lg:grid-cols-2">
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
                            <SelectItem
                              key={coreSubject.id}
                              value={coreSubject.id}
                            >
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
                          {filteredClasses?.map((cls: ClassType) => (
                            <SelectItem key={cls.class_id} value={cls.class_id}>
                              {cls.name}
                            </SelectItem>
                          ))}
                        </field.Select>
                      )}
                    </form.AppField>
                  </FieldGroup>
                  <FieldGroup className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    <form.AppField name="section">
                      {(field) => (
                        <field.Select
                          label="Section"
                          isRequired
                          className="w-full"
                          disabled={getClassesLoading}
                          error={getClassesError}
                        >
                          {filteredSections?.map((section: ClassType) => (
                            <SelectItem
                              key={section.division}
                              value={section.division}
                            >
                              {section.division}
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
                          {academicYears?.map(
                            (academicYear: AcademicYearType) => (
                              <SelectItem
                                key={academicYear.id}
                                value={academicYear.id}
                              >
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
                            ),
                          )}
                        </field.Select>
                      )}
                    </form.AppField>
                  </FieldGroup>
                  <FieldGroup className="grid grid-cols-1 gap-4 lg:grid-cols-2">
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
                            <SelectItem
                              key={teacher.user_id}
                              value={teacher.user_id}
                            >
                              {teacher.name}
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
                </FieldGroup>
              </FieldGroup>
              <Field orientation="horizontal">
                <LoadingButton type="submit" loading={createSubjectLoading}>
                  Submit
                </LoadingButton>
                <Button
                  variant="outline"
                  type="button"
                  disabled={createSubjectLoading}
                >
                  Cancel
                </Button>
              </Field>
            </FieldSet>
          </FieldGroup>
          <If test={!!createSubjectError}>
            <Typography.error className="mt-2">
              {createSubjectError}
            </Typography.error>
          </If>
        </form>
      </Card>
    </>
  );
};

export default CreateSubject;
