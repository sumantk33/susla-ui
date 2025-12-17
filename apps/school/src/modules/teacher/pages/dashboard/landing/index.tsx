import { Card, CardTitle, EventsCalendarDayView, Typography } from "@core/ui";

const sampleEvents = [
  {
    id: "1",
    title: "Maths",
    startTime: "09:30",
    endTime: "10:30",
    color: "#5b8def",
    class: "10 B",
  },
  {
    id: "2",
    title: "Science",
    startTime: "10:30",
    endTime: "12:30",
    color: "#f59e0b",
    class: "10 A",
  },
];

const TeacherDashboardLanding = () => {
  return (
    <>
      <Card className="mb-4">
        <CardTitle>Welcome to your dashboard!</CardTitle>
        <Typography.muted>
          This is your dashboard. Here you can manage your students, classes,
          and more.
        </Typography.muted>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="h-[800px]">
          <EventsCalendarDayView
            date={new Date()}
            events={sampleEvents}
            title="Your time table for the day"
          />
        </Card>
      </div>
    </>
  );
};

export default TeacherDashboardLanding;
