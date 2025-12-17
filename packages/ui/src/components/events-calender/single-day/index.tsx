import { useEffect, useRef } from "react";
import { Typography } from "@/components/ui/typography";
import { type EventsCalendarDayViewProps } from "./utils";
import { If } from "@/components/ui/If";
import { formatHour, getCurrentTimePosition, timeToPosition } from "../utils";

export function EventsCalendarDayView({
  date = new Date(),
  events = [],
  timezone = "GMT+05:30",
  title = "Calendar",
}: EventsCalendarDayViewProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Generate hours array (24-hour format)
  const hours = Array.from({ length: 24 }, (_, i) => i);

  // Format day of week and date
  const dayOfWeek = date
    .toLocaleDateString("en-US", { weekday: "short" })
    .toUpperCase();
  const dayOfMonth = date.getDate();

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
    <div className="flex overflow-auto no-scrollbar flex-col bg-background">
      {/* Header */}
      <div className="flex items-center justify-between border-b pb-3">
        <div className="flex items-center justify-between w-full">
          <Typography.h3>{title}</Typography.h3>
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-center">
              <Typography.muted className="text-xs font-medium">
                {dayOfWeek}
              </Typography.muted>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600">
                <Typography.h3 className="text-white">
                  {dayOfMonth}
                </Typography.h3>
              </div>
            </div>
            <Typography.muted>{timezone}</Typography.muted>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div
        ref={scrollContainerRef}
        className="relative flex-1 overflow-auto no-scrollbar"
      >
        <div className="relative">
          {/* Time labels and grid lines */}
          {hours.map((hour) => (
            <div key={hour} className="flex border-b h-[60px]">
              <div className="w-20 shrink-0 pr-2 pt-1 text-right">
                <Typography.muted className="text-xs">
                  {formatHour(hour)}
                </Typography.muted>
              </div>
              <div className="relative flex-1 border-l">
                {/* Event rendering area */}
              </div>
            </div>
          ))}

          {/* Events overlay */}
          <div
            className="pointer-events-none absolute left-20 right-0 top-0"
            style={{ height: "1440px" }}
          >
            {events.map((event) => {
              const startPos = timeToPosition(event.startTime);
              const endPos = timeToPosition(event.endTime);
              const height = ((endPos - startPos) / 100) * 1440;

              return (
                <div
                  key={event.id}
                  className="pointer-events-auto absolute left-2 right-2 cursor-pointer rounded-md px-2 py-1"
                  style={{
                    top: `${(startPos / 100) * 1440}px`,
                    backgroundColor: event.color || "#5b8def",

                    minHeight: `${height - 10}px`,
                    maxHeight: `${height}px`,
                    height: "fit-content",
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

          {/* Current time indicator */}
          <div
            className="pointer-events-none absolute left-0 right-0 flex items-center"
            style={{
              top: `${(getCurrentTimePosition() / 100) * 1440}px`,
            }}
          >
            <div className="h-3 w-3 shrink-0 rounded-full bg-red-500" />
            <div className="h-0.5 flex-1 bg-red-500" />
          </div>
        </div>
      </div>
    </div>
  );
}
