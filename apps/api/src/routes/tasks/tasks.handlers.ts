import { statusCodes } from "@fuecoco/http-status";

import type { AppRouteHandler } from "@/api/lib";

import { db, tasksTable } from "@/api/db";

import type { CreateTaskRoute, ListTasksRoute } from "./tasks.routes";

export const listTasksHandler: AppRouteHandler<ListTasksRoute> = async (c) => {
  const tasks = await db.query.tasksTable.findMany();
  return c.json(tasks, statusCodes.OK);
};

export const createTaskHandler: AppRouteHandler<CreateTaskRoute> = async (c) => {
  const task = c.req.valid("json");
  const [inserted] = await db.insert(tasksTable).values(task).returning();
  return c.json(inserted, statusCodes.OK);
};
