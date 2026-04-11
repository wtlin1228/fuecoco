import { statusCodes } from "@fuecoco/http-status";
import { createRoute, z } from "@hono/zod-openapi";

const tags = ["Tasks"];

export const listRoute = createRoute({
  path: "tasks",
  method: "get",
  tags,
  responses: {
    [statusCodes.OK]: {
      content: {
        "application/json": {
          schema: z.array(z.object({
            name: z.string(),
            done: z.boolean(),
          })),
        },
      },
      description: "The list of tasks",
    },
  },
});

export type ListRoute = typeof listRoute;
