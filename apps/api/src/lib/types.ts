import type { OpenAPIHono, RouteConfig, RouteHandler } from "@hono/zod-openapi";
import type { HonoLogLayerVariables } from "@loglayer/hono";
import type { Schema } from "hono";

export type AppEnv = {
  Bindings: Record<string, any>;
  Variables: HonoLogLayerVariables;
};

// eslint-disable-next-line ts/no-empty-object-type
export type AppOpenAPI<T extends Schema = {}> = OpenAPIHono<AppEnv, T>;

export type AppRouteHandler<T extends RouteConfig> = RouteHandler<T, AppEnv>;
