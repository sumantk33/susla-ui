import {
  Avatar,
  AvatarFallback,
  cn,
  LoadingButton,
  ToggleGroup,
  ToggleGroupItem,
  Typography,
} from "@core/ui";
import { Send } from "lucide-react";
import { useMemo } from "react";
import type { StudentType } from "@/types/student";
import { ATTENDANCE_STATUSES, type AttendanceStatus } from "./utils";

const ROW_GRID =
  "grid grid-cols-1 items-center gap-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1.75fr)]";

const STATUS_LABELS: Record<AttendanceStatus, string> = {
  present: "Present",
  absent: "Absent",
  late: "Late",
  leave: "Leave",
};

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/** Selected state for ToggleGroupItem (Radix uses data-[state=on]). */
function pressedSegmentClass(status: AttendanceStatus): string {
  switch (status) {
    case "present":
      return "data-[state=on]:!bg-emerald-600 data-[state=on]:!text-white";
    case "absent":
      return "data-[state=on]:!bg-red-500 data-[state=on]:!text-white";
    case "late":
      return "data-[state=on]:!bg-amber-500 data-[state=on]:!text-white";
    case "leave":
      return "data-[state=on]:!bg-primary data-[state=on]:!text-primary-foreground";
    default:
      return "";
  }
}

type AttendanceUpdateProps = {
  students: StudentType[];
  statusByUserId: Record<string, AttendanceStatus>;
  setStatusForUser: (userId: string, status: AttendanceStatus) => void;
  onSubmitAttendance: () => void;
  loading: boolean;
};

const AttendanceUpdate = ({
  students,
  statusByUserId,
  setStatusForUser,
  onSubmitAttendance,
  loading,
}: AttendanceUpdateProps) => {
  const { present, absent, other } = useMemo(() => {
    let p = 0;
    let a = 0;
    let o = 0;
    for (const s of students) {
      const st = statusByUserId[s.user_id] ?? "present";
      if (st === "present") p += 1;
      else if (st === "absent") a += 1;
      else o += 1;
    }
    return { present: p, absent: a, other: o };
  }, [students, statusByUserId]);

  return (
    <div className="flex flex-col gap-0 mt-8">
      <div
        className="overflow-hidden rounded-xl border border-border bg-card"
        role="table"
        aria-label="Student attendance"
      >
        <div
          className={cn(
            ROW_GRID,
            "border-b border-border bg-muted/50 px-4 py-3 text-xs font-medium tracking-wide text-muted-foreground uppercase",
          )}
          role="row"
        >
          <span role="columnheader">Student</span>
          <span className="sm:text-center" role="columnheader">
            Student ID
          </span>
          <span className="sm:text-right" role="columnheader">
            Attendance status
          </span>
        </div>

        <ul className="divide-y divide-border" role="rowgroup">
          {students.map((student) => {
            const current = statusByUserId[student.user_id] ?? "present";
            return (
              <li key={student.user_id} role="row">
                <div
                  className={cn(
                    ROW_GRID,
                    "px-4 py-4 transition-colors hover:bg-muted/20",
                  )}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar className="size-11 shrink-0">
                      <AvatarFallback className="text-sm font-semibold">
                        {getInitials(student.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <Typography.p className="truncate font-semibold text-foreground">
                        {student.name}
                      </Typography.p>
                      <Typography.muted className="truncate text-sm">
                        {student.email}
                      </Typography.muted>
                    </div>
                  </div>
                  <Typography.p className="font-mono text-sm text-muted-foreground tabular-nums sm:text-center">
                    {student.usn}
                  </Typography.p>
                  <div className="flex justify-stretch sm:justify-end">
                    <ToggleGroup
                      type="single"
                      spacing={1}
                      value={current}
                      onValueChange={(v) => {
                        if (v)
                          setStatusForUser(
                            student.user_id,
                            v as AttendanceStatus,
                          );
                      }}
                      aria-label={`Attendance for ${student.name}`}
                      className={cn(
                        "inline-flex w-full max-w-md flex-wrap justify-end gap-1 rounded-full border border-border bg-muted/80 p-1 sm:w-auto sm:min-w-[min(100%,20rem)] sm:flex-nowrap",
                      )}
                    >
                      {ATTENDANCE_STATUSES.map((status) => (
                        <ToggleGroupItem
                          key={status}
                          value={status}
                          className={cn(
                            "h-auto min-h-0 flex-1 basis-0 rounded-full border-0 bg-transparent px-2 py-1.5 text-xs font-medium shadow-none transition-colors sm:min-w-0 sm:px-3",
                            "text-muted-foreground hover:bg-background/60 hover:text-foreground",
                            "data-[state=off]:bg-transparent data-[state=on]:shadow-sm",
                            pressedSegmentClass(status),
                          )}
                        >
                          {STATUS_LABELS[status]}
                        </ToggleGroupItem>
                      ))}
                    </ToggleGroup>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div
        className={cn(
          "sticky bottom-0 z-10 -mx-4 mt-6 border-t border-border bg-card px-4 pt-4 pb-2 md:-mx-6 md:px-6",
        )}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            <span className="inline-flex items-center gap-2">
              <span
                className="size-2 shrink-0 rounded-full bg-emerald-600"
                aria-hidden
              />
              <span>{present} Present</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                className="size-2 shrink-0 rounded-full bg-red-500"
                aria-hidden
              />
              <span>{absent} Absent</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                className="size-2 shrink-0 rounded-full bg-primary"
                aria-hidden
              />
              <span>{other} Other</span>
            </span>
          </div>
          <LoadingButton
            type="button"
            className="gap-2 self-end sm:self-auto"
            onClick={onSubmitAttendance}
            loading={loading}
          >
            Submit Attendance
            <Send className="size-4" />
          </LoadingButton>
        </div>
      </div>
    </div>
  );
};

export default AttendanceUpdate;
