import type { ClassType } from "./columns";

export const filterActiveClasses = (
  classes: ClassType[] | null
): ClassType[] => {
  if (!classes) return [];
  return classes.filter((cls) => cls.is_active);
};
