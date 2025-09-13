import type { LowerCaseOption } from "../interface/util.interface";

export const capitalize = (str: string): string =>
  str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

export const truncate = (
  str: string,
  maxLength: number,
  formatTruncate = "..."
): string =>
  str.length > maxLength ? str.slice(0, maxLength) + formatTruncate : str;

export const lowercase = (str: string, options?: LowerCaseOption): string => {
  if (!options) return str.toLowerCase();

  let result = str;

  if (options.all) {
    result = result.toLowerCase();
  } else {
    const max = options.maxLength ?? result.length;
    result = result.slice(0, max).toLowerCase() + result.slice(max);
  }

  return result;
};
