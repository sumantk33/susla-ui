import { API_ROUTES } from "@/config/api-routes";
import {
  Card,
  CardContent,
  Badge,
  CardDescription,
  CardHeader,
  CardTitle,
  EventsCalendarDayView,
  useApi,
  WithHoc,
} from "@core/ui";
import { AlertCircle, CalendarIcon, Clock } from "lucide-react";
import { useEffect } from "react";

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

const upcomingTests = [
  {
    id: 1,
    name: "Mathematics Mid-Term",
    subject: "Maths",
    date: "Jan 5, 2025",
    time: "10:00 AM - 11:30 AM",
    daysLeft: 8,
    totalStudents: 45,
    status: "Upcoming",
    color: "bg-blue-100 text-blue-900",
  },
  {
    id: 2,
    name: "Science Practical Exam",
    subject: "Science",
    date: "Jan 8, 2025",
    time: "2:00 PM - 4:00 PM",
    daysLeft: 11,
    totalStudents: 42,
    status: "Upcoming",
    color: "bg-orange-100 text-orange-900",
  },
  {
    id: 3,
    name: "English Literature Quiz",
    subject: "English",
    date: "Jan 2, 2025",
    time: "11:00 AM - 12:00 PM",
    daysLeft: 5,
    totalStudents: 45,
    status: "Urgent",
    color: "bg-red-100 text-red-900",
  },
];

const TeacherDashboardLanding = () => {
  return (
    <>
      <Card className="mb-4">
        <CardTitle>Welcome to your dashboard!</CardTitle>
        <CardDescription>
          This is your dashboard. Here you can manage your students, classes,
          and more.
        </CardDescription>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="h-[800px]">
          <EventsCalendarDayView
            date={new Date()}
            events={sampleEvents}
            title="Your time table for the day"
          />
        </Card>

        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Assessment Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-linear-to-br from-blue-50 to-blue-100 rounded-lg p-4">
                  <div className="text-2xl font-bold text-blue-900">3</div>
                  <div className="text-xs text-blue-700 font-medium mt-1">
                    Upcoming Events
                  </div>
                </div>
                <div className="bg-linear-to-br from-green-50 to-green-100 rounded-lg p-4">
                  <div className="text-2xl font-bold text-green-900">127</div>
                  <div className="text-xs text-green-700 font-medium mt-1">
                    Total Students
                  </div>
                </div>
                <div className="bg-linear-to-br from-purple-50 to-purple-100 rounded-lg p-4">
                  <div className="text-2xl font-bold text-purple-900">5</div>
                  <div className="text-xs text-purple-700 font-medium mt-1">
                    Avg. Duration (hrs)
                  </div>
                </div>
                <div className="bg-linear-to-br from-orange-50 to-orange-100 rounded-lg p-4">
                  <div className="text-2xl font-bold text-orange-900">42</div>
                  <div className="text-xs text-orange-700 font-medium mt-1">
                    Classes
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-blue-50/50">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertCircle className="size-5 text-blue-600" />
                Upcoming Events
              </CardTitle>
              <CardDescription>Next scheduled events</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingTests.map((test) => (
                <div
                  key={test.id}
                  className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h4 className="font-semibold text-sm text-foreground">
                        {test.name}
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        {test.subject}
                      </p>
                    </div>
                    <Badge
                      variant={
                        test.status === "Urgent" ? "destructive" : "secondary"
                      }
                      className="shrink-0 text-xs"
                    >
                      {test.daysLeft} days
                    </Badge>
                  </div>

                  <div className="space-y-2 text-xs text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <CalendarIcon className="size-3.5" />
                      {test.date}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="size-3.5" />
                      {test.time}
                    </div>
                    <div className="pt-2 border-t border-gray-200">
                      <span className="text-gray-600">
                        {test.totalStudents} students enrolled
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
};

const TeacherDashboardLandingHOC = () => {
  const { url: dashboardUrl, method: dashboardMethod } =
    API_ROUTES.TEACHER.DASHBOARD;

  const {
    apiCall: getDashboard,
    // data: dashboard,
    loading: getDashboardLoading,
    error: getDashboardError,
  } = useApi({
    url: dashboardUrl(),
    method: dashboardMethod,
  });

  useEffect(() => {
    getDashboard();
  }, [getDashboard]);

  return (
    <WithHoc
      loading={getDashboardLoading}
      error={!!getDashboardError}
      errorMessage={getDashboardError}
    >
      <TeacherDashboardLanding />
    </WithHoc>
  );
};

export default TeacherDashboardLandingHOC;
