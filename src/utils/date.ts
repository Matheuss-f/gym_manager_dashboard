import { DateTime } from 'luxon';

export function formatDate(date: string, format = 'dd/MM/yyyy'): string {
  return DateTime.fromISO(date).toFormat(format);
}

export default DateTime;
