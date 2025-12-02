import { format, parse, parseISO, isValid } from 'date-fns';
import { utcToZonedTime, zonedTimeToUtc } from 'date-fns-tz';

export const parseDateTime = (dateString: string): Date | null => {
  const patterns = [
    'MMM dd, yyyy h:mm a',
    'MM/dd/yyyy HH:mm',
    'yyyy-MM-dd HH:mm',
  ];

  for (const pattern of patterns) {
    try {
      const date = parse(dateString, pattern, new Date());
      if (isValid(date)) {
        return date;
      }
    } catch (error) {
      continue;
    }
  }

  try {
    const date = parseISO(dateString);
    if (isValid(date)) {
      return date;
    }
  } catch (error) {
    return null;
  }

  return null;
};

export const formatDateTime = (date: Date, formatStr = 'yyyy-MM-dd HH:mm:ss'): string => {
  return format(date, formatStr);
};

export const convertToTimezone = (date: Date, timezone: string): Date => {
  return utcToZonedTime(date, timezone);
};

export const convertToUTC = (date: Date, timezone: string): Date => {
  return zonedTimeToUtc(date, timezone);
};
