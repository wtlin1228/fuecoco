import { statusCodes } from "@fuecoco/http-status";
import { createRoute, z } from "@hono/zod-openapi";

import { insertTaskSchema, selectTasksSchema } from "@/api/db";
import { createErrorSchema } from "@/api/lib";

const tags = ["Tasks"];

export const listTasksRoute = createRoute({
  path: "tasks",
  method: "get",
  tags,
  responses: {
    [statusCodes.OK]: {
      content: {
        "application/json": {
          schema: z.array(selectTasksSchema),
        },
      },
      description: "The list of tasks",
    },
  },
});

export const createTaskRoute = createRoute({
  path: "tasks",
  method: "post",
  tags,
  request: {
    body: {
      content: {
        "application/json": {
          schema: insertTaskSchema,
        },
      },
      required: true,
      description: "The task to create",
    },
  },
  responses: {
    [statusCodes.OK]: {
      content: {
        "application/json": {
          schema: selectTasksSchema,
        },
      },
      description: "The created task",
    },
    [statusCodes.UNPROCESSABLE_ENTITY]: {
      content: {
        "application/json": {
          schema: createErrorSchema(insertTaskSchema),
        },
      },
      description: "The validation error(s)",
    },
  },
});

export type ListTasksRoute = typeof listTasksRoute;
export type CreateTaskRoute = typeof createTaskRoute;
