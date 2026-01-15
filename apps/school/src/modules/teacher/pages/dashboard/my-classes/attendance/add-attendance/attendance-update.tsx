import {
  Button,
  DataTable,
  DatePicker,
  Label,
  usePaginationParams,
} from "@core/ui";
import { columns } from "./columns";
import type { StudentMockType } from "./mock";
import { useState } from "react";

const AttendanceUpdate = ({ students }: { students: StudentMockType[] }) => {
  const pagination = usePaginationParams(1, students.length);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const handleDateChange = (_date: Date | undefined) => {
    if (_date) {
      setSelectedDate(_date);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Label htmlFor="attendance-date">Date: </Label>
          <DatePicker
            id="attendance-date"
            date={selectedDate}
            onChange={handleDateChange}
          />
        </div>
        <Button>Submit</Button>
      </div>
      <DataTable
        columns={columns}
        data={students}
        pagination={pagination}
        selectAllByDefault
        disableTableSettings
        disableViewOptions
      />
    </div>
  );
};

export default AttendanceUpdate;
