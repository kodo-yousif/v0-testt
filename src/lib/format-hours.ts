const hourRegex = /\b(\d{1,2}):(\d{2})\b/g;

const formatHourMatch = (_match: string, hour: string, min: string) => {
  // Remove leading zero from hour but preserve "00" minutes
  const formattedHour = String(Number(hour));
  return `<span>${formattedHour}</span>:${min}`;
};

const formatHours = (hours?: string): string => {
  if (!hours) return '---';

  try {
    // Replace all hours matching HH:MM with a formatted HTML string
    return hours.replace(hourRegex, formatHourMatch);
  } catch {
    return '---';
  }
};

export default formatHours;
