import { ValidationTargets } from "hono";
import { zValidator as zv } from "@hono/zod-validator";
import { ValidationException } from "../utils/exceptions/validation-exception";
import type { $ZodType } from "zod/v4/core";

export const zValidator = <
  T extends $ZodType,
  Target extends keyof ValidationTargets,
>(
  target: Target,
  schema: T,
) =>
  zv(target, schema, (result, c) => {
    if (!result.success) {
      throw new ValidationException(result.error);
    }
  });
