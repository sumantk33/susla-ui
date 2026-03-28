import type { MyClassType } from "./columns";

export type TeacherClassCardItem = {
  id: string;
  name: string;
  code: string;
  section: string;
  students: number;
  subject: string;
  color: string;
  textColor: string;
  gradeLevel: number;
  class_id: string;
  take_attendance: boolean;
};

export type TeacherClassesByGrade = {
  grade: string;
  gradeLevel: number;
  classes: TeacherClassCardItem[];
};

const PALETTES = [
  { color: "bg-blue-50 border-blue-300", textColor: "text-blue-700" },
  { color: "bg-orange-50 border-orange-300", textColor: "text-orange-700" },
  { color: "bg-green-50 border-green-300", textColor: "text-green-700" },
  { color: "bg-purple-50 border-purple-300", textColor: "text-purple-700" },
  { color: "bg-rose-50 border-rose-300", textColor: "text-rose-700" },
] as const;

function parseGradeLevel(className: string): number {
  const digits = className.replace(/\D/g, "");
  const n = parseInt(digits, 10);
  return Number.isFinite(n) ? n : 0;
}

function formatGradeLabel(level: number, className: string): string {
  if (level > 0) {
    const j = level % 10;
    const k = level % 100;
    let suffix = "th";
    if (j === 1 && k !== 11) suffix = "st";
    else if (j === 2 && k !== 12) suffix = "nd";
    else if (j === 3 && k !== 13) suffix = "rd";
    return `${level}${suffix} Grade`;
  }
  return className.trim() || "Unknown grade";
}

function mapRowToCard(row: MyClassType, paletteIndex: number): TeacherClassCardItem {
  const { color, textColor } = PALETTES[paletteIndex % PALETTES.length];
  const gradeLevel = parseGradeLevel(row.class_name);
  const slug = `${row.class_name}-${row.section}-${row.core_subject_name}`.replace(
    /\s+/g,
    "-",
  );
  return {
    id: row.class_id,
    name: `${row.core_subject_name} - Section ${row.section}`,
    code: slug,
    section: row.section,
    students: row.total_students_enrolled,
    subject: row.core_subject_name,
    color,
    textColor,
    gradeLevel,
    class_id: row.class_id,
    take_attendance: row.take_attendance,
  };
}

/** Groups API `myClasses` by grade (`class_name`), same shape as mock `classesData`. */
export function groupMyClassesByGrade(
  myClasses: MyClassType[],
): TeacherClassesByGrade[] {
  const byGrade = new Map<
    string,
    { level: number; label: string; rows: MyClassType[] }
  >();

  for (const row of myClasses) {
    const level = parseGradeLevel(row.class_name);
    const key = level > 0 ? String(level) : row.class_name || "unknown";
    let bucket = byGrade.get(key);
    if (!bucket) {
      bucket = {
        level,
        label: formatGradeLabel(level, row.class_name),
        rows: [],
      };
      byGrade.set(key, bucket);
    }
    bucket.rows.push(row);
  }

  return [...byGrade.values()]
    .sort((a, b) => b.level - a.level)
    .map((bucket) => ({
      grade: bucket.label,
      gradeLevel: bucket.level,
      classes: bucket.rows.map((row, i) => mapRowToCard(row, i)),
    }));
}
