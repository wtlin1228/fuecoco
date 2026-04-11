import { createRouter } from "@/api/lib";

import { listHandler } from "./tasks.handlers";
import { listRoute } from "./tasks.routes";

export const router = createRouter();

router.openapi(listRoute, listHandler);
