interface CalendarEvent {
  id: string;
  title: string;
  date: string; // "YYYY-MM-DD" format
  startTime: string; // "HH:MM" format
  endTime: string; // "HH:MM" format
  color?: string;
  class?: string;
}

interface EventsCalendarWeekViewProps {
  weekStartDate?: Date;
  events?: CalendarEvent[];
  timezone?: string;
  title: string;
}

// Generate hours array (24-hour format)
const hours = Array.from({ length: 24 }, (_, i) => i);

// Get the 7 days of the week starting from weekStartDate
const getWeekDays = (weekStartDate: Date) => {
  const days = [];
  const start = new Date(weekStartDate);
  // Set to start of week (Sunday)
  start.setDate(start.getDate() - start.getDay());

  for (let i = 0; i < 7; i++) {
    const day = new Date(start);
    day.setDate(start.getDate() + i);
    days.push(day);
  }
  return days;
};

// Check if a day is today
const isToday = (date: Date) => {
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

export type { EventsCalendarWeekViewProps };
export { hours, getWeekDays, isToday };
