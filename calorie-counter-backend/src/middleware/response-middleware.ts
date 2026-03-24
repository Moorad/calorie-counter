import { createMiddleware } from "hono/factory";

export const responseMiddleware = createMiddleware(async (c, next) => {
  await next();
  console.log("Entered", c.res.ok);
  if (c.res.ok) {
    c.res = c.json({ success: true, data: await c.res.json() });
  }
});
