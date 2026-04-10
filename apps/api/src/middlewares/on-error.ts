import type { ErrorHandler } from "hono";
import type { ContentfulStatusCode } from "hono/utils/http-status";

import { statusCodes } from "@fuecoco/http-status";

import type { AppEnv } from "@/api/types.js";

import env from "@/api/env.js";

export const onError: ErrorHandler<AppEnv> = (err, c) => {
  c.var.logger.withError(err).error("request error");

  const currentStatus = "status" in err
    ? err.status
    : c.newResponse(null).status;

  const statusCode = currentStatus !== statusCodes.OK
    ? (currentStatus as ContentfulStatusCode)
    : statusCodes.INTERNAL_SERVER_ERROR;

  const isProduction = c.env?.NODE_ENV || env.NODE_ENV === "production";

  return c.json(
    {
      message: err.message,
      stack: isProduction ? undefined : err.stack,
    },
    statusCode,
  );
};
