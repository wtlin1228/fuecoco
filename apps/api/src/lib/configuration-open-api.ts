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
  }, {
    // prefer "oneOf" over "anyOf", see https://www.speakeasy.com/blog/openapi-tips-oneof-allof-anyof
    // fixed here: https://github.com/asteasolutions/zod-to-openapi?tab=readme-ov-file#generation-options
    unionPreferredType: "oneOf",
  });

  app.get("/scalar", Scalar({
    theme: "default", // deepSpace is laggy when scrolling
    layout: "classic",
    defaultHttpClient: {
      targetKey: "node",
      clientKey: "fetch",
    },
    url: "/doc",
  }));
}
