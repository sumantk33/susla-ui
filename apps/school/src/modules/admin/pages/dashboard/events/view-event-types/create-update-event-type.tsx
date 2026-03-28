import type { EventType } from "@/types/event";
import {
  FieldSet,
  LoadingButton,
  useAppForm,
  zodBoolean,
  zodObject,
  zodString,
  type zodInfer,
} from "@core/ui";

interface CreateUpdateEventTypeProps {
  eventType?: EventType;
  ctaLoading: boolean;
  handleCtaClick: (values: UpdateEventTypeFormSchemaType) => void;
}

const UpdateEventTypeFormSchema = zodObject({
  name: zodString().min(1, "Name is required"),
  code: zodString().min(1, "Code is required"),
  color: zodString().min(1, "Color is required"),
  is_system: zodBoolean().default(false).optional(),
});

export type UpdateEventTypeFormSchemaType = zodInfer<
  typeof UpdateEventTypeFormSchema
> & {
  id?: string;
};

const emptyEventType: EventType = {
  id: "",
  name: "",
  code: "",
  color: "#333333",
  is_system: false,
  created_at: "",
  updated_at: "",
};

const UpdateForm = ({
  eventType,
  ctaLoading,
  handleCtaClick,
}: {
  eventType: EventType;
  ctaLoading: boolean;
  handleCtaClick: (values: UpdateEventTypeFormSchemaType) => void;
}) => {
  const form = useAppForm({
    defaultValues: {
      name: eventType.name,
      code: eventType.code,
      color: eventType.color,
      is_system: eventType.is_system,
    } satisfies UpdateEventTypeFormSchemaType as UpdateEventTypeFormSchemaType,
    validators: { onSubmit: UpdateEventTypeFormSchema },
    onSubmit: ({ value, formApi }) => {
      console.log("first", value);
      handleCtaClick({
        name: value.name,
        code: value.code,
        color: value.color,
        is_system: value.is_system,
        id: eventType?.id ?? "",
      });
      formApi.reset();
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <FieldSet>
        <form.AppField name="name">
          {(field) => (
            <field.Input
              label="Name"
              isRequired
              placeholder="e.g. Exam, Birthday, etc."
            />
          )}
        </form.AppField>
        <form.AppField name="code">
          {(field) => (
            <field.Input
              label="Code"
              isRequired
              placeholder="e.g. EXAM, BIRTHDAY, etc."
            />
          )}
        </form.AppField>
        <form.AppField name="color">
          {(field) => (
            <field.ColorPicker label="Color" isRequired className="w-6 h-8" />
          )}
        </form.AppField>
        <form.AppField name="is_system">
          {(field) => <field.Checkbox label="System Event" />}
        </form.AppField>
        <LoadingButton className="w-full" loading={ctaLoading}>
          Create
        </LoadingButton>
      </FieldSet>
    </form>
  );
};

const CreateUpdateEventType = (props: CreateUpdateEventTypeProps) => {
  const { eventType, ctaLoading, handleCtaClick } = props;

  return (
    <UpdateForm
      eventType={eventType ?? emptyEventType}
      ctaLoading={ctaLoading}
      handleCtaClick={(values: UpdateEventTypeFormSchemaType) =>
        handleCtaClick(values)
      }
    />
  );
};

export default CreateUpdateEventType;
