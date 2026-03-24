import z from "zod";
import gemini from "../clients/gemini";
import db from "../clients/db";
import { productsTable } from "../db/schema";
import { eq } from "drizzle-orm";
import { queryProductByBarcode } from "../queries/product";
import logger from "../logger";
import { normalizeBarcode } from "../utils/barcode";
import { HTTPException } from "hono/http-exception";
import { InternalServerException } from "../utils/exceptions/internal-server-exception";

const GEMINI_MODEL = "gemini-3-flash-preview";

const caloriePromptSchema = z.object({
  calories: z.number(),
  protein_g: z.number(),
  carbs_g: z.number(),
  fat_g: z.number(),
  sugar_g: z.number(),
  confidence: z.literal(["low", "medium", "high"]),
});

export const promptCalories = async (foodDesc: string) => {
  const res = await gemini.models.generateContent({
    model: GEMINI_MODEL,
    contents: foodDesc,
    config: {
      systemInstruction:
        "You are a nutrition expert. When given a food description, estimate calories and macros accurately. If quantity is unspecified, assume a typical single serving.",
      responseMimeType: "application/json",
      responseJsonSchema: z.toJSONSchema(caloriePromptSchema),
    },
  });

  if (!res.text) {
    throw new InternalServerException("Missing model response");
  }

  const parsedRes = await caloriePromptSchema.parseAsync(JSON.parse(res.text));

  return parsedRes;
};

export const retrieveProductFromBarcode = async (barcode: string) => {
  const normBarcode = normalizeBarcode(barcode);

  const existingProduct = await db
    .select()
    .from(productsTable)
    .where(eq(productsTable.barcode, normBarcode))
    .execute();

  if (existingProduct.length > 0) {
    logger.info(
      { id: existingProduct[0]?.id, normBarcode },
      `Found an existing product`,
    );
    return existingProduct[0];
  }

  const newProduct = await queryProductByBarcode(normBarcode);

  const [{ insertedId }] = await db
    .insert(productsTable)
    .values(newProduct)
    .returning({ insertedId: productsTable.id })
    .execute();

  return {
    id: insertedId,
    ...newProduct,
  };
};
