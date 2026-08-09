import { Locale } from 'next-intl';

const MINUTE = 60;
const HOUR = MINUTE * 60;
const DAY = HOUR * 24;
const WEEK = DAY * 7;
const MONTH = DAY * 30;
const YEAR = DAY * 365;

const UNITS: [number, Intl.RelativeTimeFormatUnit][] = [
  [YEAR, 'year'],
  [MONTH, 'month'],
  [WEEK, 'week'],
  [DAY, 'day'],
  [HOUR, 'hour'],
  [MINUTE, 'minute'],
];

/**
 * "5 hours ago" / "5 часов назад" from a CMS timestamp.
 *
 * The news cards used to carry this string pre-written in the content JSON; now that the
 * articles come from the CMS they carry a date instead, and the wording is derived here so
 * neither the API nor the editor has to think about phrasing per language.
 */
export default function formatRelativeTime(
  date: string | null | undefined,
  locale: Locale
): string {
  if (!date) return '';

  const then = new Date(date).getTime();

  if (Number.isNaN(then)) return '';

  const seconds = Math.round((then - Date.now()) / 1000);
  const absolute = Math.abs(seconds);

  const formatter = new Intl.RelativeTimeFormat(locale, { numeric: 'always' });

  for (const [size, unit] of UNITS) {
    if (absolute >= size) {
      return formatter.format(Math.round(seconds / size), unit);
    }
  }

  return formatter.format(0, 'minute');
}
