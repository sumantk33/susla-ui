import { API_ROUTES } from "@/config/api-routes";
import type { EventType } from "@/types/event";
import {
  Button,
  Card,
  CardContent,
  DataTable,
  SectionDescription,
  SectionHeader,
  SectionTitle,
  toast,
  useApi,
  useModal,
  usePaginationParams,
} from "@core/ui";
import { useEffect } from "react";
import { eventTypesColumns } from "./columns";
import CreateUpdateEventType, {
  type UpdateEventTypeFormSchemaType,
} from "./create-update-event-type";
import { PlusIcon } from "lucide-react";

type CreateUpdateEventTypePayloadProps = Omit<
  EventType,
  "created_at" | "updated_at" | "id"
>;

const EventTypes = () => {
  const pagination = usePaginationParams(1);

  const { url: getEventTypesUrl } = API_ROUTES.EVENTS.GET_EVENT_TYPES;
  const { url: updateEventTypeUrl, method: updateEventTypeMethod } =
    API_ROUTES.EVENTS.UPDATE_EVENT_TYPE;
  const { url: createEventTypeUrl, method: createEventTypeMethod } =
    API_ROUTES.EVENTS.CREATE_EVENT_TYPE;
  const { url: deleteEventTypeUrl, method: deleteEventTypeMethod } =
    API_ROUTES.EVENTS.DELETE_EVENT_TYPE;

  const { open, close } = useModal();

  const {
    apiCall: getEventTypes,
    data: eventTypes,
    loading: getEventTypesLoading,
  } = useApi<EventType[]>({
    url: getEventTypesUrl(),
  });

  const { apiCall: updateEventType, loading: updateEventTypeLoading } = useApi<
    EventType,
    CreateUpdateEventTypePayloadProps
  >({
    url: updateEventTypeUrl(""),
    method: updateEventTypeMethod,
  });

  const { apiCall: createEventType, loading: createEventTypeLoading } = useApi<
    EventType,
    CreateUpdateEventTypePayloadProps
  >({
    url: createEventTypeUrl(),
    method: createEventTypeMethod,
  });

  const { apiCall: deleteEventType, loading: deleteEventTypeLoading } = useApi({
    url: deleteEventTypeUrl(""),
    method: deleteEventTypeMethod,
  });

  const handleUpdateEventType = async (
    values: UpdateEventTypeFormSchemaType,
  ) => {
    const { apiError } = await updateEventType({
      url: updateEventTypeUrl(values.id ?? ""),
      body: {
        name: values.name,
        code: values.code,
        color: values.color,
        is_system: !!values.is_system,
      },
    });

    if (!apiError) {
      toast.success("Event type updated successfully");
      getEventTypes({ disableCache: true });
      close();
    } else {
      toast.error(apiError);
    }
  };

  const handleRowAction = (id: string) => {
    const eventType = eventTypes?.find((eventType) => eventType.id === id);
    if (!eventType) return;

    open({
      title: "Update Event Type",
      children: (
        <CreateUpdateEventType
          eventType={eventType || undefined}
          ctaLoading={updateEventTypeLoading}
          handleCtaClick={(values: UpdateEventTypeFormSchemaType) =>
            handleUpdateEventType(values)
          }
        />
      ),
      onClose: () => close(),
    });
  };

  const handleCreateEventType = async (
    values: UpdateEventTypeFormSchemaType,
  ) => {
    const { apiError } = await createEventType({
      body: {
        name: values.name,
        code: values.code,
        color: values.color,
        is_system: !!values.is_system,
      },
    });

    if (!apiError) {
      toast.success("Event type created successfully");
      getEventTypes({ disableCache: true });
      close();
    } else {
      toast.error(apiError);
    }
  };

  const handleCreateEventClick = () => {
    open({
      title: "Create Event Type",
      children: (
        <CreateUpdateEventType
          ctaLoading={createEventTypeLoading}
          handleCtaClick={(values: UpdateEventTypeFormSchemaType) =>
            handleCreateEventType(values)
          }
        />
      ),
    });
  };

  const handleDeleteEventType = async (id: string) => {
    const { apiError } = await deleteEventType({
      url: deleteEventTypeUrl(id),
    });
    if (!apiError) {
      toast.success("Event type deleted successfully");
      getEventTypes({ disableCache: true });
    } else {
      toast.error(apiError);
    }
  };

  useEffect(() => {
    getEventTypes();
  }, [getEventTypes]);

  return (
    <Card>
      <SectionHeader>
        <div className="flex justify-between items-center">
          <SectionTitle>Event Types</SectionTitle>
          <Button variant="link" onClick={handleCreateEventClick}>
            <PlusIcon />
            Add Event Type
          </Button>
        </div>
      </SectionHeader>
      <SectionDescription>
        Event Types are used to categorize events.
      </SectionDescription>

      <CardContent>
        <DataTable
          columns={eventTypesColumns(
            handleRowAction,
            handleDeleteEventType,
            deleteEventTypeLoading,
          )}
          data={eventTypes || []}
          pagination={pagination}
          loading={getEventTypesLoading}
        />
      </CardContent>
    </Card>
  );
};

export default EventTypes;
