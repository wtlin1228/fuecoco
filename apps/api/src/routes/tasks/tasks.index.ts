import { createRouter } from "@/api/lib";

import { createTaskHandler, deleteOneTaskHandler, getOneTaskHandler, listTasksHandler, patchOneTaskHandler } from "./tasks.handlers";
import { createTaskRoute, deleteOneTaskRoute, getOneTaskRoute, listTasksRoute, patchOneTaskRoute } from "./tasks.routes";

export const router = createRouter()
  .openapi(listTasksRoute, listTasksHandler)
  .openapi(createTaskRoute, createTaskHandler)
  .openapi(getOneTaskRoute, getOneTaskHandler)
  .openapi(patchOneTaskRoute, patchOneTaskHandler)
  .openapi(deleteOneTaskRoute, deleteOneTaskHandler);
