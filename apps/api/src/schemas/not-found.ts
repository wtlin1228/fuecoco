import { reasonPhrases } from "@fuecoco/http-status";

import { createMessageObjectSchema } from "./create-message-object";

export const notFoundSchema = createMessageObjectSchema(reasonPhrases.NOT_FOUND);
