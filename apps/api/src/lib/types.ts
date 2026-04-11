import type { OpenAPIHono } from "@hono/zod-openapi";
import type { HonoLogLayerVariables } from "@loglayer/hono";

export type AppEnv = {
  Bindings: Record<string, any>;
  Variables: HonoLogLayerVariables;
};

export type AppOpenAPI = OpenAPIHono<AppEnv>;
