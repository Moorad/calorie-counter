export const lstrip = (str: string, char: string) => {
  let isFullyStripped = !str.startsWith(char);

  while (!isFullyStripped) {
    str = str.substring(1);

    isFullyStripped = !str.startsWith(char);
  }

  return str;
};
