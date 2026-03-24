import { Product } from "@openfoodfacts/openfoodfacts-nodejs";
import off from "../clients/open-food-facts";
import { normalizeBarcode } from "../utils/barcode";
import { tryNum } from "../utils/tryNum";
import logger from "../logger";

export const queryProductByBarcode = async (normBarcode: string) => {
  logger.info({ normBarcode }, "Fetching product from OpenFoodFacts API");

  const { data, error } = await off.getProductV2(normBarcode);

  if (error) {
    throw new Error("Failed to fetch product", error);
  }

  const product = data?.product as Product;

  return {
    barcode: data?.code ?? normBarcode,
    name: product.product_name ?? "Unknown",
    brand: product.brands ?? null,
    imageUrl: product.image_url ?? null,
    kcal100g: tryNum(product.nutriments?.["energy-kcal_100g"]),
    fat100g: tryNum(product.nutriments?.["fat_100g"]),
    carbs100g: tryNum(product.nutriments?.["carbohydrates_100g"]),
    protein100g: tryNum(product.nutriments?.["proteins_100g"]),
    sugar100g: tryNum(product.nutriments?.["sugars_100g"]),
    quantity: tryNum(product.product_quantity),
    quantityUnit:
      (product.product_quantity_unit as "g" | "ml" | undefined) ?? null,
  };
};
