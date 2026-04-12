import { reasonPhrases, statusCodes } from "@fuecoco/http-status";
import { eq } from "drizzle-orm";

import type { AppRouteHandler } from "@/api/lib";

import { db, tasksTable } from "@/api/db";
import { ZOD_ERROR_CODES, ZOD_ERROR_MESSAGES } from "@/api/lib";

import type { CreateTaskRoute, DeleteOneTaskRoute, GetOneTaskRoute, ListTasksRoute, PatchOneTaskRoute } from "./tasks.routes";

export const listTasksHandler: AppRouteHandler<ListTasksRoute> = async (c) => {
  const tasks = await db.query.tasksTable.findMany();
  return c.json(tasks, statusCodes.OK);
};

export const createTaskHandler: AppRouteHandler<CreateTaskRoute> = async (c) => {
  const task = c.req.valid("json");
  const [inserted] = await db.insert(tasksTable).values(task).returning();
  return c.json(inserted, statusCodes.OK);
};

export const getOneTaskHandler: AppRouteHandler<GetOneTaskRoute> = async (c) => {
  const { id } = c.req.valid("param");
  const task = await db.query.tasksTable.findFirst({
    where(fields, operators) {
      return operators.eq(fields.id, id);
    },
  });

  if (!task) {
    return c.json({
      message: reasonPhrases.NOT_FOUND,
    }, statusCodes.NOT_FOUND);
  }

  return c.json(task, statusCodes.OK);
};

export const patchOneTaskHandler: AppRouteHandler<PatchOneTaskRoute> = async (c) => {
  const { id } = c.req.valid("param");
  const updates = c.req.valid("json");

  if (Object.keys(updates).length === 0) {
    return c.json(
      {
        success: false,
        error: {
          issues: [
            {
              code: ZOD_ERROR_CODES.INVALID_UPDATES,
              path: [],
              message: ZOD_ERROR_MESSAGES.NO_UPDATES,
            },
          ],
          name: "ZodError",
        },
      },
      statusCodes.UNPROCESSABLE_ENTITY,
    );
  }

  const [task] = await db.update(tasksTable)
    .set(updates)
    .where(eq(tasksTable.id, id))
    .returning();

  if (!task) {
    return c.json(
      {
        message: reasonPhrases.NOT_FOUND,
      },
      statusCodes.NOT_FOUND,
    );
  }

  return c.json(task, statusCodes.OK);
};

export const deleteOneTaskHandler: AppRouteHandler<DeleteOneTaskRoute> = async (c) => {
  const { id } = c.req.valid("param");
  const result = await db.delete(tasksTable)
    .where(eq(tasksTable.id, id));

  if (result.rowsAffected === 0) {
    return c.json(
      {
        message: statusCodes.NOT_FOUND,
      },
      statusCodes.NOT_FOUND,
    );
  }

  return c.body(null, statusCodes.NO_CONTENT);
};
