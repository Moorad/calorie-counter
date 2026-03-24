export const tryNum = (value: any): number | null => {
  const num = Number(value);

  if (isNaN(num)) {
    return null;
  }

  return num;
};
