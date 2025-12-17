interface CalendarEvent {
  id: string;
  title: string;
  startTime: string; // "HH:MM" format
  endTime: string; // "HH:MM" format
  color?: string;
  class?: string;
}

interface EventsCalendarDayViewProps {
  title: string;
  date?: Date;
  events?: CalendarEvent[];
  timezone?: string;
}

export type { CalendarEvent, EventsCalendarDayViewProps };
