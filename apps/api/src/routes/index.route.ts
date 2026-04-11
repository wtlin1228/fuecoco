import { statusCodes } from "@fuecoco/http-status";
import { createRoute } from "@hono/zod-openapi";

import { createRouter } from "@/api/lib";
import { createMessageObjectSchema } from "@/api/schemas";

export const router = createRouter();

router.openapi(createRoute({
  tags: ["Index"],
  method: "get",
  path: "/",
  responses: {
    [statusCodes.OK]: {
      content: {
        "application/json": {
          schema: createMessageObjectSchema("Fuecoco API"),
        },
      },
      description: "Fuecoco API Index",
    },
  },
}), (c) => {
  return c.json({
    message: "Fuecoco API",
  }, statusCodes.OK);
});
