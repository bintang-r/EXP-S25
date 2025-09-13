export const formatDate = (date: Date, separator = "-"): string => {
  const day = String(date.getDate()).padStart(2, "0"); // format 12 / 01
  const month = String(date.getMonth()).padStart(2, "0");
  const year = String(date.getFullYear());

  return [year, month, day].join(separator); // join with separator default (-)
};

export const daysBetween = (dateOne: Date, dateTwo: Date): number => {
  const diffTime = Math.abs(dateOne.getTime() - dateTwo.getTime()); // number absolute less result
  const milliseconds = 1000;
  const secound = 60;
  const minute = 60;
  const hours = 24;
  return Math.ceil(diffTime / (milliseconds * secound * minute * hours));
};
