import { varchar } from "drizzle-orm/pg-core";
import { real } from "drizzle-orm/pg-core";
import { pgEnum } from "drizzle-orm/pg-core";
import { text } from "drizzle-orm/pg-core";
import { integer } from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";

export const quantityUnitEnum = pgEnum("quantity_unit", ["g", "ml"]);

export const productsTable = pgTable("products", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  barcode: varchar({
    length: 32,
  }).notNull(),
  name: text().notNull(),
  brand: text(),
  imageUrl: text("image_url"),
  kcal100g: real("kcal_100g"),
  fat100g: real("fat_100g"),
  carbs100g: real("carb_100g"),
  protein100g: real("protein_100g"),
  sugar100g: real("sugar_100g"),
  quantity: real("quantity"),
  quantityUnit: quantityUnitEnum("quantity_unit"),
});
