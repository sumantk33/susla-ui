import type { TeacherType } from "../create-teachers/utils";

export const formatTeachersData = (teachers: TeacherType[]): TeacherType[] => {
    return (teachers ?? []).map(teacher => ({
        ...teacher,
        full_name: `${teacher.first_name} ${teacher.last_name}`,
    }))
}