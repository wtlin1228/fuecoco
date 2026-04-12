import { statusCodes } from "@fuecoco/http-status";
import { createRoute, z } from "@hono/zod-openapi";

import { insertTaskSchema, selectTasksSchema } from "@/api/db";
import { patchTasksSchema } from "@/api/db/schema";
import { createErrorSchema } from "@/api/lib";
import { idParamsSchema, notFoundSchema } from "@/api/schemas";

const tags = ["Tasks"];

export const listTasksRoute = createRoute({
  path: "/tasks",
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
  path: "/tasks",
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

export const getOneTaskRoute = createRoute({
  path: "/tasks/{id}",
  method: "get",
  tags,
  request: {
    params: idParamsSchema,
  },
  responses: {
    [statusCodes.OK]: {
      content: {
        "application/json": {
          schema: selectTasksSchema,
        },
      },
      description: "The requested task",
    },
    [statusCodes.NOT_FOUND]: {
      content: {
        "application/json": {
          schema: notFoundSchema,
        },
      },
      description: "Task not found",
    },
    [statusCodes.UNPROCESSABLE_ENTITY]: {
      content: {
        "application/json": {
          schema: createErrorSchema(idParamsSchema),
        },
      },
      description: "Invalid id error",
    },
  },
});

export const patchOneTaskRoute = createRoute({
  path: "/tasks/{id}",
  method: "patch",
  tags,
  request: {
    params: idParamsSchema,
    body: {
      content: {
        "application/json": {
          schema: patchTasksSchema,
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
      description: "The requested task",
    },
    [statusCodes.NOT_FOUND]: {
      content: {
        "application/json": {
          schema: notFoundSchema,
        },
      },
      description: "Task not found",
    },
    [statusCodes.UNPROCESSABLE_ENTITY]: {
      content: {
        "application/json": {
          schema: createErrorSchema(idParamsSchema)
            .or(createErrorSchema(patchTasksSchema)),
        },
      },
      description: "The validation error(s)",
    },
  },
});

export const deleteOneTaskRoute = createRoute({
  path: "/tasks/{id}",
  method: "delete",
  tags,
  request: {
    params: idParamsSchema,
  },
  responses: {
    [statusCodes.NO_CONTENT]: {
      description: "Task deleted",
    },
    [statusCodes.NOT_FOUND]: {
      content: {
        "application/json": {
          schema: notFoundSchema,
        },
      },
      description: "Task not found",
    },
    [statusCodes.UNPROCESSABLE_ENTITY]: {
      content: {
        "application/json": {
          schema: createErrorSchema(idParamsSchema),
        },
      },
      description: "Invalid id error",
    },
  },
});

export type ListTasksRoute = typeof listTasksRoute;
export type CreateTaskRoute = typeof createTaskRoute;
export type GetOneTaskRoute = typeof getOneTaskRoute;
export type PatchOneTaskRoute = typeof patchOneTaskRoute;
export type DeleteOneTaskRoute = typeof deleteOneTaskRoute;
