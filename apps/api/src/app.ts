import { configurationOpenAPI, createApp } from "@/api/lib";
import { indexRoute, tasksRouter } from "@/api/routes";

export const app = createApp();

configurationOpenAPI(app);

[indexRoute, tasksRouter].forEach((router) => {
  app.route("/", router);
});
