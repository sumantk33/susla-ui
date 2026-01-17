import { format } from "date-fns";

const formatDate = (date: Date, _format: string) => {
  return format(date, _format);
};

export { formatDate };
