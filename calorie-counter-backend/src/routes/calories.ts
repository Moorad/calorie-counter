import { zValidator } from "../middleware/zod-validator-middleware";
import { Hono } from "hono";
import z from "zod";
import {
  retrieveProductFromBarcode,
  promptCalories,
} from "../controllers/calories";
import { InternalServerException } from "../utils/exceptions/internal-server-exception";

export const caloriesRoutes = new Hono();

const promptSchema = z.object({
  q: z.string().min(1),
});

caloriesRoutes.get("/prompt", zValidator("query", promptSchema), async (c) => {
  const query = c.req.query("q");

  if (!query) {
    throw new InternalServerException(
      "Missing query despite passing validation",
    );
  }

  const promptRes = await promptCalories(query);

  return c.json(promptRes);
});

const barcodeSchema = z.object({
  code: z.string().min(1),
});

caloriesRoutes.get(
  "/barcode",
  zValidator("query", barcodeSchema),
  async (c) => {
    const code = c.req.query("code");

    if (!code) {
      throw new InternalServerException(
        "Missing query despite passing validation",
      );
    }

    const product = await retrieveProductFromBarcode(code);

    return c.json(product);
  },
);
