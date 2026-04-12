import { createRouter } from "@/api/lib";

import { createTaskHandler, listTasksHandler } from "./tasks.handlers";
import { createTaskRoute, listTasksRoute } from "./tasks.routes";

export const router = createRouter()
  .openapi(listTasksRoute, listTasksHandler)
  .openapi(createTaskRoute, createTaskHandler);
