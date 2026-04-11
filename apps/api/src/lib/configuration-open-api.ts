import { Scalar } from "@scalar/hono-api-reference";

import type { AppOpenAPI } from "./types";

import packageJson from "../../package.json";

export function configurationOpenAPI(app: AppOpenAPI) {
  app.doc("/doc", {
    openapi: "3.0.0",
    info: {
      version: packageJson.version,
      title: "Fuecoco API",
    },
  });

  app.get("/scalar", Scalar({
    theme: "deepSpace",
    layout: "classic",
    defaultHttpClient: {
      targetKey: "node",
      clientKey: "fetch",
    },
    url: "/doc",
  }));
}
