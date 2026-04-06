import { API_ROUTES } from "@/config/api-routes";

import {
  FieldGroup,
  formatDate,
  LoadingButton,
  SelectItem,
  uniqBy,
  useApi,
  useAppForm,
  useModal,
} from "@core/ui";
import { useEffect, useMemo, useState } from "react";
import {
  addHomeworkSchema,
  type AddHomeworkSchemaType,
} from "./add-homework-utils";
import type { MyClassType } from "../classes/columns";

type CreateHomeworkRequestBody = {
  title: string;
  description: string;
  due_date: string;
  subject_id: string | undefined;
  class_id: string;
  section: string | undefined;
};

const CreateHomework = () => {
  const { close } = useModal();

  const { url: getMyClassesUrl } = API_ROUTES.TEACHER.MY_CLASSES;
  const { url: createHomeworkUrl, method: createHomeworkMethod } =
    API_ROUTES.TEACHER.CREATE_HOMEWORK;

  const [filteredSubjects, setFilteredSubjects] = useState<MyClassType[]>([]);

  const { apiCall: getMyClasses, data: myClasses } = useApi<MyClassType[]>({
    url: getMyClassesUrl(),
  });

  const { apiCall: createHomework, loading: createHomeworkLoading } = useApi<
    undefined,
    CreateHomeworkRequestBody
  >({
    url: createHomeworkUrl(),
    method: createHomeworkMethod,
  });

  const form = useAppForm({
    defaultValues: {
      title: "",
      description: "",
      due_date: new Date(),
      class_id: "",
      subject_name: "",
    } satisfies AddHomeworkSchemaType,
    validators: {
      onSubmit: addHomeworkSchema,
    },
    onSubmit: async ({ value }) => {
      const selectedClass = myClasses?.find(
        (cls: MyClassType) =>
          cls.class_id === value.class_id &&
          cls.core_subject_name === value.subject_name,
      );
      const payload: CreateHomeworkRequestBody = {
        title: value.title,
        description: value.description,
        due_date: formatDate(value.due_date, "yyyy-MM-dd"),
        subject_id: selectedClass?.core_subject_name,
        class_id: value.class_id,
        section: selectedClass?.section,
      };
      await createHomework({ body: payload });
      close();
    },
    listeners: {
      onChange: ({ fieldApi }) => {
        if (fieldApi.name === "class_id") {
          setFilteredSubjects(
            myClasses?.filter(
              (cls: MyClassType) => cls.class_id === fieldApi.getValue(),
            ) ?? [],
          );
        }
      },
    },
  });

  console.log("filteredSubjects", filteredSubjects);

  const uniqueClasses = useMemo(() => {
    return uniqBy(myClasses, "class_id");
  }, [myClasses]);

  useEffect(() => {
    getMyClasses();
  }, [getMyClasses]);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <FieldGroup>
        <FieldGroup>
          <form.AppField name="class_id">
            {(field) => (
              <field.Select label="Class" isRequired className="w-full">
                {uniqueClasses?.map((cls: MyClassType) => (
                  <SelectItem key={cls.class_id} value={cls.class_id}>
                    {`${cls.class_name} - ${cls.section}`}
                  </SelectItem>
                ))}
              </field.Select>
            )}
          </form.AppField>
          <form.AppField name="subject_name">
            {(field) => (
              <field.Select label="Subject" isRequired className="w-full">
                {!filteredSubjects.length ? (
                  <SelectItem value="__no_class__" disabled>
                    Please select a class to view subjects
                  </SelectItem>
                ) : (
                  filteredSubjects?.map((cls: MyClassType) => (
                    <SelectItem
                      key={`${cls.class_id}-${cls.section}-${cls.core_subject_name}`}
                      value={cls.core_subject_name}
                    >
                      {cls.core_subject_name}
                    </SelectItem>
                  ))
                )}
              </field.Select>
            )}
          </form.AppField>
          <form.AppField name="title">
            {(field) => <field.Input label="Title" isRequired />}
          </form.AppField>
          <form.AppField name="description">
            {(field) => <field.Textarea label="Description" />}
          </form.AppField>
          <form.AppField name="due_date">
            {(field) => <field.DatePicker label="Due Date" isRequired />}
          </form.AppField>
        </FieldGroup>
        <LoadingButton type="submit" loading={createHomeworkLoading}>
          Create Homework
        </LoadingButton>
      </FieldGroup>
    </form>
  );
};

export default CreateHomework;
