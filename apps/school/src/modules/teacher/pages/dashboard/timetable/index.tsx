import { Card, EventsCalendarWeekView } from "@core/ui";

// Generate events for Monday to Saturday (Dec 15-20, 2025)
const generateEvents = () => {
  const subjects = [
    { title: "Maths", color: "#5b8def" },
    { title: "Science", color: "#f59e0b" },
    { title: "English", color: "#10b981" },
    { title: "History", color: "#8b5cf6" },
    { title: "Geography", color: "#ec4899" },
    { title: "Physics", color: "#06b6d4" },
    { title: "Chemistry", color: "#f97316" },
    { title: "Biology", color: "#84cc16" },
    { title: "Computer Science", color: "#6366f1" },
    { title: "Art", color: "#ef4444" },
  ];

  const classes = [
    "10 A",
    "10 B",
    "11 A",
    "11 B",
    "12 A",
    "12 B",
    "9 A",
    "9 B",
  ];
  const timeSlots = [
    { start: "08:00", end: "09:00" },
    { start: "09:00", end: "10:00" },
    { start: "10:00", end: "11:00" },
    { start: "11:00", end: "12:00" },
    { start: "12:00", end: "13:00" },
    { start: "13:00", end: "14:00" },
    { start: "14:00", end: "15:00" },
    { start: "15:00", end: "16:00" },
  ];

  const dates = [
    "2025-12-15", // Monday
    "2025-12-16", // Tuesday
    "2025-12-17", // Wednesday
    "2025-12-18", // Thursday
    "2025-12-19", // Friday
    "2025-12-20", // Saturday
  ];

  const events: Array<{
    id: string;
    title: string;
    startTime: string;
    endTime: string;
    color: string;
    date: string;
    class: string;
  }> = [];

  let eventId = 1;

  dates.forEach((date) => {
    const numClasses = Math.floor(Math.random() * 2) + 3; // 3-4 classes per day
    const usedTimeSlots = new Set<number>();

    for (let i = 0; i < numClasses; i++) {
      // Pick a random time slot that hasn't been used
      let timeSlotIndex;
      do {
        timeSlotIndex = Math.floor(Math.random() * timeSlots.length);
      } while (usedTimeSlots.has(timeSlotIndex));
      usedTimeSlots.add(timeSlotIndex);

      const subject = subjects[Math.floor(Math.random() * subjects.length)];
      const classRoom = classes[Math.floor(Math.random() * classes.length)];
      const timeSlot = timeSlots[timeSlotIndex];

      events.push({
        id: String(eventId++),
        title: subject.title,
        startTime: timeSlot.start,
        endTime: timeSlot.end,
        color: subject.color,
        date,
        class: classRoom,
      });
    }
  });

  return events;
};

const sampleEvents = generateEvents();

const TimeTable = () => {
  return (
    <>
      <Card className="mb-4 h-[1000px]">
        <EventsCalendarWeekView
          weekStartDate={new Date(2025, 11, 14)} // Week of December 14-20, 2025
          events={sampleEvents}
          timezone="GMT+05:30"
          title="My Time Table"
        />
      </Card>
    </>
  );
};

export default TimeTable;
