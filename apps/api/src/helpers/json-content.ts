import type { z } from "@hono/zod-openapi";

export function jsonContent(schema: z.ZodObject, description: string) {
  return {
    content: {
      "application/json": {
        schema,
      },
    },
    description,
  };
}
