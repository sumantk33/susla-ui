import { createContext, useContext } from "react";
import type { ICalendarContext } from "../contexts/calendar-context";

export const CalendarContext = createContext({} as ICalendarContext);

export function useCalendar(): ICalendarContext {
  const context = useContext(CalendarContext);
  if (!context)
    throw new Error("useCalendar must be used within a CalendarProvider.");
  return context;
}
