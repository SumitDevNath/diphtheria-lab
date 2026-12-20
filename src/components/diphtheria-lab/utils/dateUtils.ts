import dayjs, { type Dayjs } from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";

import { DATE_FORMAT } from "../constants/sectionConstants";

dayjs.extend(customParseFormat);

export function parseDate(value: string): Dayjs | null {
  if (value.trim() === "") return null;

  const parsed = dayjs(value, DATE_FORMAT, true);
  return parsed.isValid() ? parsed : null;
}

export function isValidDate(value: string): boolean {
  return value.trim() === "" || parseDate(value) !== null;
}

export function isFutureDate(value: string): boolean {
  const parsed = parseDate(value);

  return parsed !== null && parsed.isAfter(dayjs().startOf("day"), "day");
}

export function isDateBefore(first: string, second: string): boolean {
  const firstDate = parseDate(first);
  const secondDate = parseDate(second);

  return (
    firstDate !== null &&
    secondDate !== null &&
    firstDate.isBefore(secondDate, "day")
  );
}

export function toDisplayDate(value: Dayjs | null): string {
  return value?.isValid() ? value.format(DATE_FORMAT) : "";
}
