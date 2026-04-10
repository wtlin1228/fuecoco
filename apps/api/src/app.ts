import { OpenAPIHono } from "@hono/zod-openapi";

import type { AppEnv } from "@/api/types";

import { notFound, onError, pinoLogger } from "@/api/middlewares";

import { serveEmojiFavicon } from "./middlewares/serve-emoji-favicon";

export const app = new OpenAPIHono<AppEnv>();
app.use(serveEmojiFavicon("🫪"));
app.use(pinoLogger());

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.get("/error", (c) => {
  c.status(422);
  c.var.logger.debug("dddd bbbb gggg");
  throw new Error("oh no");
});

app.notFound(notFound);
app.onError(onError);
