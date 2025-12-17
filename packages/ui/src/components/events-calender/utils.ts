const currentTime = new Date();

// Calculate current time position (as percentage of day)
const getCurrentTimePosition = () => {
  const hours = currentTime.getHours();
  const minutes = currentTime.getMinutes();
  return ((hours + minutes / 60) / 24) * 100;
};

// Convert time string to position percentage
const timeToPosition = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return ((hours + minutes / 60) / 24) * 100;
};

// Format hour label
const formatHour = (hour: number) => {
  if (hour === 0) return "12 AM";
  if (hour < 12) return `${hour} AM`;
  if (hour === 12) return "12 PM";
  return `${hour - 12} PM`;
};

// Format date to YYYY-MM-DD in local timezone
const formatDateLocal = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export {
  currentTime,
  getCurrentTimePosition,
  timeToPosition,
  formatHour,
  formatDateLocal,
};
