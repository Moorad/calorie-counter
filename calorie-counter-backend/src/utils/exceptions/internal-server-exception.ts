import { HTTPException } from "hono/http-exception";

export class InternalServerException extends HTTPException {
  constructor(additionalInfo?: string) {
    super(500, {
      message: "Internal Server Error",
      cause: additionalInfo,
    });
  }
}
