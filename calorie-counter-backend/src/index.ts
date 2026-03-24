import { serve } from "@hono/node-server";
import { Hono } from "hono";
import "dotenv/config";
import { logger } from "hono/logger";
import { caloriesRoutes } from "./routes/calories";
import pLogger from "./logger";
import { responseMiddleware } from "./middleware/response-middleware";
import { HTTPException } from "hono/http-exception";

const app = new Hono();

app.use(logger((msg, ...rest) => pLogger.info(rest, msg)));
app.use(responseMiddleware);

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.route("/calories", caloriesRoutes);

app.onError((e, c) => {
  if (e instanceof HTTPException) {
    return c.json(
      {
        success: false,
        error: e.message,
      },
      e.status,
    );
  }

  pLogger.error(e);

  return c.json({ success: false, error: "Internal Server Error" }, 500);
});

serve(
  {
    fetch: app.fetch,
    port: 3000,
  },
  (info) => {
    pLogger.info(`Server is running on http://localhost:${info.port}`);
  },
);
