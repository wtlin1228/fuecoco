import type { Hook } from "@hono/zod-openapi";

import { statusCodes } from "@fuecoco/http-status";
import { OpenAPIHono } from "@hono/zod-openapi";

import { notFound, onError, pinoLogger, serveEmojiFavicon } from "@/api/middlewares";

import type { AppEnv } from "./types";

const defaultHook: Hook<any, AppEnv, any, any> = (result, c) => {
  if (!result.success) {
    return c.json({
      success: false,
      error: {
        name: result.error.name,
        issues: result.error.issues,
      },
    }, statusCodes.UNPROCESSABLE_ENTITY);
  }
};

export function createRouter() {
  return new OpenAPIHono<AppEnv>({
    strict: false,
    defaultHook,
  });
}

export function createApp() {
  const app = createRouter();

  app.use(serveEmojiFavicon("🤐"));
  app.use(pinoLogger());

  app.notFound(notFound);
  app.onError(onError);

  return app;
}
