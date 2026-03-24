import { HTTPException } from "hono/http-exception";
import z from "zod";

export class ValidationException extends HTTPException {
  constructor(zodError: Parameters<typeof z.prettifyError>[0]) {
    super(400, {
      message: z.prettifyError(zodError),
    });
  }
}
