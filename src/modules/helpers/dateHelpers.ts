const pad = (num: number, length = 2) => `${num}`.padStart(length, '0');

/** Formats a date with the `yyyy`, `mm` and `dd` tokens, using local time. */
export const format = (date: Date | undefined, pattern: string) => {
  if (!date || Number.isNaN(date.getTime())) return undefined;

  return pattern
    .replace('yyyy', pad(date.getFullYear(), 4))
    .replace('mm', pad(date.getMonth() + 1))
    .replace('dd', pad(date.getDate()));
};
