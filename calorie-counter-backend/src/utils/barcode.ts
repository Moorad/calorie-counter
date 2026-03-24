import { lstrip } from "./strings";

export const normalizeBarcode = (barcode: string) => {
  let normalizedBarcode = lstrip(barcode, "0");

  if (normalizedBarcode.length > 8) {
    normalizedBarcode = normalizedBarcode.padStart(13, "0");
  }

  return normalizedBarcode;
};
