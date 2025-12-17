import { Typography } from "@/components/ui/typography";
import { cn } from "@/lib";
import {
  formatDateLocal,
  formatHour,
  getCurrentTimePosition,
  timeToPosition,
} from "../utils";
import {
  getWeekDays,
  hours,
  isToday,
  type EventsCalendarWeekViewProps,
} from "./utils";
import { useEffect, useRef } from "react";
import { If } from "@/components/ui/If";

export function EventsCalendarWeekView({
  weekStartDate = new Date(),
  events = [],
  timezone = "GMT+05:30",
  title = "Time Table",
}: EventsCalendarWeekViewProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const weekDays = getWeekDays(weekStartDate);

  // Get events for a specific date
  const getEventsForDate = (date: Date) => {
    const dateStr = formatDateLocal(date);
    return events.filter((event) => event.date === dateStr);
  };

  // Get current day column index (0-6 for Sun-Sat)
  const getCurrentDayColumn = () => {
    return weekDays.findIndex((day) => isToday(day));
  };

  const currentDayColumn = getCurrentDayColumn();

  // Scroll to center current time indicator on load
  useEffect(() => {
    const scrollToCurrentTime = () => {
      const container = scrollContainerRef.current;
      if (!container) return;

      // Use the same calculation as getCurrentTimePosition
      const timePercentage = getCurrentTimePosition();
      const currentTimePos = (timePercentage / 100) * 1440;

      const containerHeight = container.clientHeight;
      const scrollHeight = container.scrollHeight;

      // Only scroll if container has valid dimensions and is scrollable
      if (containerHeight > 0 && scrollHeight > containerHeight) {
        // Calculate scroll position to center the current time
        const scrollPosition = currentTimePos - containerHeight / 2;

        // Clamp scroll position to valid range
        const maxScroll = scrollHeight - containerHeight;
        const clampedPosition = Math.max(
          0,
          Math.min(scrollPosition, maxScroll)
        );

        container.scrollTo({
          top: clampedPosition,
          behavior: "smooth",
        });
      }
    };

    // Wait for DOM to be ready and container to have dimensions
    // Use multiple attempts to ensure container is rendered
    const timeoutId1 = setTimeout(scrollToCurrentTime, 100);
    const timeoutId2 = setTimeout(scrollToCurrentTime, 300);
    const timeoutId3 = setTimeout(scrollToCurrentTime, 500);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        requestAnimationFrame(scrollToCurrentTime);
      });
    });

    return () => {
      clearTimeout(timeoutId1);
      clearTimeout(timeoutId2);
      clearTimeout(timeoutId3);
    };
  }, []);

  return (
    <div className="flex h-screen flex-col bg-background overflow-auto no-scrollbar">
      {/* Header */}
      <div className="flex items-center justify-between border-b px-4 py-2">
        <div className="flex items-center justify-between w-full mb-4">
          <Typography.h3>{title}</Typography.h3>
          <Typography.muted>{timezone}</Typography.muted>
        </div>
      </div>

      {/* Week header with days */}
      <div className="flex border-b">
        <div className="w-16 shrink-0 border-r" />
        {weekDays.map((day, index) => (
          <div
            key={index}
            className="flex flex-1 flex-col items-center border-r py-2 last:border-r-0"
          >
            <Typography.muted className="text-xs font-medium">
              {day
                .toLocaleDateString("en-US", { weekday: "short" })
                .toUpperCase()}
            </Typography.muted>
            <div
              className={`mt-1 flex h-10 w-10 items-center justify-center rounded-full ${
                isToday(day) ? "bg-blue-600 text-white" : ""
              }`}
            >
              <Typography.h4 className={cn(isToday(day) ? "" : "font-medium")}>
                {day.getDate()}
              </Typography.h4>
            </div>
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div
        ref={scrollContainerRef}
        className="relative flex-1 overflow-auto no-scrollbar"
      >
        <div className="relative min-w-max">
          {/* Time labels and grid */}
          {hours.map((hour) => (
            <div key={hour} className="flex" style={{ height: "60px" }}>
              {/* Time label */}
              <div className="w-16 shrink-0 border-b border-r pr-2 pt-1 text-right">
                <Typography.muted className="text-xs">
                  {formatHour(hour)}
                </Typography.muted>
              </div>
              {/* Day columns */}
              {weekDays.map((_, dayIndex) => (
                <div
                  key={dayIndex}
                  className="relative flex-1 border-b border-r last:border-r-0"
                  style={{ minWidth: "120px" }}
                >
                  {/* Grid cell */}
                </div>
              ))}
            </div>
          ))}

          {/* Events overlay */}
          <div
            className="pointer-events-none absolute left-16 right-0 top-0"
            style={{ height: "1440px" }}
          >
            {weekDays.map((day, dayIndex) => {
              const dayEvents = getEventsForDate(day);
              const columnWidth = 100 / 7;

              return (
                <div
                  key={dayIndex}
                  className="absolute top-0"
                  style={{
                    left: `${dayIndex * columnWidth}%`,
                    width: `${columnWidth}%`,
                    height: "100%",
                  }}
                >
                  {dayEvents.map((event) => {
                    const startPos = timeToPosition(event.startTime);
                    const endPos = timeToPosition(event.endTime);
                    const height = ((endPos - startPos) / 100) * 1440;

                    return (
                      <div
                        key={event.id}
                        className="pointer-events-auto absolute cursor-pointer rounded-md px-2 py-1 shadow-md"
                        style={{
                          top: `${(startPos / 100) * 1440}px`,
                          minHeight: `${height - 10}px`,
                          maxHeight: `${height}px`,
                          height: "fit-content",
                          left: "2px",
                          right: "2px",
                          backgroundColor: event.color || "#5b8def",
                        }}
                      >
                        <div className="flex items-center justify-between my-1">
                          <Typography.small className="text-white">
                            {event.title}
                          </Typography.small>
                          <If test={!!event.class}>
                            <Typography.small className="text-white">
                              {event.class}
                            </Typography.small>
                          </If>
                        </div>
                        <div className="text-xs text-white/90">
                          {event.startTime} – {event.endTime}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>

          {/* Current time indicator */}
          {currentDayColumn !== -1 && (
            <div
              className="pointer-events-none absolute flex items-center"
              style={{
                top: `${(getCurrentTimePosition() / 100) * 1440}px`,
                left: `calc(1rem + ${(currentDayColumn / 7) * 100}%)`,
                width: `calc(100% / 7)`,
              }}
            >
              <div className="h-3 w-3 shrink-0 rounded-full bg-red-500" />
              <div className="h-0.5 flex-1 bg-red-500" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
