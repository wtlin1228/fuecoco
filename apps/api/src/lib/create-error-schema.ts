import { z } from "@hono/zod-openapi";

/**
 * Note: this function only create the top level field errors
 */
export function createErrorSchema<T extends z.ZodType>(schema: T) {
  const { error } = schema.safeParse(
    schema.def.type === "array"
      // @ts-expect-error it's safe since schema is z.ZodArray
      ? [schema.element.def.type === "string" ? 123 : "invalid"]
      : {},
  );

  const example = error
    ? {
        name: error.name,
        issues: error.issues.map(issue => ({
          code: issue.code,
          path: issue.path,
          message: issue.message,
        })),
      }
    : {
        name: "ZodError",
        issues: [
          {
            code: "invalid_type",
            path: ["fieldName"],
            message: "Expected string, received undefined",
          },
        ],
      };

  return z.object({
    success: z.boolean().openapi({
      example: false,
    }),
    error: z
      .object({
        issues: z.array(
          z.object({
            code: z.string(),
            path: z.array(z.union([z.string(), z.number()])),
            message: z.string().optional(),
          }),
        ),
        name: z.string(),
      })
      .openapi({
        example,
      }),
  });
}
