const ACADEMIC_YEAR_TABS = {
  CREATE: "create",
};

const CURRENT_YEAR = new Date().getFullYear();
const ACADEMIC_YEAR_ENUMS = Array.from(
  { length: 21 },
  (_, i) => new Date(CURRENT_YEAR - 10 + i, 0, 1) // January 1st of each year
);

export { ACADEMIC_YEAR_TABS, ACADEMIC_YEAR_ENUMS, CURRENT_YEAR };
