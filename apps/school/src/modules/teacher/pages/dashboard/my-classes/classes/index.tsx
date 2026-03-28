import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  cn,
  DataTable,
  If,
  Input,
  Label,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  useApi,
  usePaginationParams,
  WithHoc,
} from "@core/ui";
import { Users, BookOpen, ExternalLink } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { columns, type MyClassType } from "./columns";
import { groupMyClassesByGrade, type TeacherClassCardItem } from "./utils";
import { Link } from "react-router-dom";
import { PAGE_ROUTES } from "@/config/routes";
import { API_ROUTES } from "@/config/api-routes";
import type { StudentType } from "@/types/student";

const DetailContainer = ({
  label,
  value,
}: {
  label: string;
  value: string | number | undefined;
}) => {
  return (
    <div className="grid grid-cols-[0.5fr_3fr]">
      <Label htmlFor={label}>{label}</Label>
      <Input id={label} value={value} disabled />
    </div>
  );
};

const ClassSheet = ({
  classId,
  classesFlat,
  open,
  onOpenChange,
}: {
  classId: string;
  classesFlat: TeacherClassCardItem[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) => {
  const pagination = usePaginationParams(3); // TODO: Need to update the total pages

  const { method, url } = API_ROUTES.ADMIN.STUDENTS.GET_STUDENTS;

  const {
    apiCall: getStudents,
    data: students,
    loading: getStudentsLoading,
    error: getStudentsError,
  } = useApi<StudentType[]>({
    url: url({ class_id: classId }),
    method: method,
  });

  useEffect(() => {
    if (!classId) return;
    getStudents();
  }, [getStudents, classId]);

  if (!classId) return null;

  const chosenClass = classesFlat.find((cls) => cls.id === classId);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="min-w-150">
        <SheetHeader>
          <SheetTitle>Class Details</SheetTitle>
          <SheetDescription>
            View and manage class information for {chosenClass?.code || classId}
            .
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto">
          <div className="grid mb-6 auto-rows-min gap-6 px-4">
            <DetailContainer label="Name" value={chosenClass?.name} />
            <DetailContainer label="Section" value={chosenClass?.section} />
            <DetailContainer label="Subject" value={chosenClass?.subject} />
            <DetailContainer label="Students" value={chosenClass?.students} />
          </div>

          <div className="flex flex-col gap-2 px-4">
            <div className="flex items-center justify-between">
              <SheetTitle>Students List</SheetTitle>

              <If test={!!chosenClass?.take_attendance}>
                <Button asChild>
                  <Link
                    to={`${PAGE_ROUTES.TEACHER.ATTENDANCE_ADD}?class=${chosenClass?.gradeLevel}&section=${chosenClass?.section}`}
                  >
                    Take Attendance
                    <ExternalLink />
                  </Link>
                </Button>
              </If>
            </div>
            <DataTable
              columns={columns}
              data={students ?? []}
              pagination={pagination}
              loading={getStudentsLoading}
              error={getStudentsError}
            />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

const Classes = ({ myClasses }: { myClasses: MyClassType[] | undefined }) => {
  const [selectedClass, setSelectedClass] = useState<string>("");
  const [open, setOpen] = useState<boolean>(false);

  const classesByGrade = useMemo(
    () => groupMyClassesByGrade(myClasses ?? []),
    [myClasses],
  );

  const classesFlat = useMemo(
    () => classesByGrade.flatMap((g) => g.classes),
    [classesByGrade],
  );

  const handleClassClick = (classId: string) => {
    setSelectedClass(classId);
    setOpen(true);
  };

  return (
    <>
      <ClassSheet
        classId={selectedClass}
        classesFlat={classesFlat}
        open={open}
        onOpenChange={setOpen}
      />
      <CardTitle>My Classes</CardTitle>
      <CardDescription>
        All the classes you are assigned to are listed here.
      </CardDescription>

      <CardContent className="flex flex-col gap-8 mt-6">
        {classesByGrade.map((gradeGroup) => (
          <div
            key={`${gradeGroup.gradeLevel}-${gradeGroup.grade}`}
            className="flex flex-col gap-4"
          >
            {/* Grade Header */}
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-xl font-bold text-foreground">
                {gradeGroup.grade}
              </h2>
              <Badge variant="outline" className="text-sm">
                {gradeGroup.classes.length}{" "}
                {gradeGroup.classes.length > 1 ? "classes" : "class"}
              </Badge>
              {/* Horizontal Dotted Line */}
              <div className="flex-1 border-t border-dotted" />
            </div>

            {/* Classes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {gradeGroup.classes.map((classItem) => (
                <Card
                  key={`${classItem.class_id}-${classItem.subject}`}
                  onClick={() => handleClassClick(classItem.id)}
                  className={cn(
                    "border cursor-pointer transition-all hover:shadow-md hover:scale-100",
                    classItem.color,
                  )}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <CardTitle
                          className={cn("text-lg", classItem.textColor)}
                        >
                          {classItem.name}
                        </CardTitle>
                        <CardDescription className="mt-1">
                          {classItem.code}
                        </CardDescription>
                      </div>
                      <Badge variant="secondary" className="shrink-0">
                        {classItem.section}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {/* Subject */}
                      <div className="flex items-center gap-2">
                        <BookOpen className="size-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          {classItem.subject}
                        </span>
                      </div>

                      {/* Student Count */}
                      <div className="flex items-center gap-2">
                        <Users className="size-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          {classItem.students} students
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </>
  );
};

const ClassesHOC = () => {
  const { url } = API_ROUTES.TEACHER.MY_CLASSES;

  const {
    apiCall: getMyClasses,
    data: myClasses,
    loading: getMyClassesLoading,
    error: getMyClassesError,
  } = useApi<MyClassType[]>({
    url: url(),
  });

  useEffect(() => {
    getMyClasses();
  }, [getMyClasses]);

  return (
    <Card>
      <WithHoc
        loading={getMyClassesLoading}
        error={!!getMyClassesError}
        errorMessage={getMyClassesError}
      >
        <Classes myClasses={myClasses ?? []} />
      </WithHoc>
    </Card>
  );
};

export default ClassesHOC;
