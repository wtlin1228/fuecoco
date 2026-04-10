import { honoLogLayer } from "@loglayer/hono";
import { PinoTransport } from "@loglayer/transport-pino";
import { LogLayer } from "loglayer";
import pino from "pino";
import pretty from "pino-pretty";
import { serializeError } from "serialize-error";

import env from "@/api/env";

export function pinoLogger() {
  return honoLogLayer({ instance: new LogLayer({
    errorSerializer: (err) => {
      if (env.NODE_ENV === "production") {
        return serializeError({ message: err.message, name: err.name });
      }
      else {
        return serializeError(err);
      }
    },
    transport: new PinoTransport({
      logger: pino({
        level: env.LOG_LEVEL,
      }, env.NODE_ENV === "production" ? undefined : pretty()),
    }),
  }) });
}
