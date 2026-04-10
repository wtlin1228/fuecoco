import type { NotFoundHandler } from "hono";

import { reasonPhrases, statusCodes } from "@fuecoco/http-status";

export const notFound: NotFoundHandler = (c) => {
  return c.json({
    message: `${reasonPhrases.NOT_FOUND} - ${c.req.path}`,
  }, statusCodes.NOT_FOUND);
};
