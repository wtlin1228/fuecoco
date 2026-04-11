import type { AppRouteHandler } from "@/api/lib";

import type { ListRoute } from "./tasks.routes";

export const listHandler: AppRouteHandler<ListRoute> = (c) => {
  return c.json([{
    name: "Learn Hono",
    done: false,
  }]);
};
