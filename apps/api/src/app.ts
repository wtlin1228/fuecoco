import { configurationOpenAPI, createApp } from "@/api/lib";
import { indexRoute } from "@/api/routes";

export const app = createApp();

configurationOpenAPI(app);

[indexRoute].forEach((router) => {
  app.route("/", router);
});
