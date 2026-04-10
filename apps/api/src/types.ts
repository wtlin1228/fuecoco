import type { HonoLogLayerVariables } from "@loglayer/hono";

export type AppEnv = {
  Bindings: Record<string, any>;
  Variables: HonoLogLayerVariables;
};
