import { statusCodes } from "@fuecoco/http-status";
import { createRoute } from "@hono/zod-openapi";

import { jsonContent } from "@/api/helpers";
import { createRouter } from "@/api/lib";
import { createMessageObjectSchema } from "@/api/schemas";

export const router = createRouter();

router.openapi(createRoute({
  tags: ["Index"],
  method: "get",
  path: "/",
  responses: {
    [statusCodes.OK]: jsonContent(
      createMessageObjectSchema("Fuecoco API"),
      "Fuecoco API Index",
    ),
  },
}), (c) => {
  return c.json({
    message: "Fuecoco API",
  }, statusCodes.OK);
});
