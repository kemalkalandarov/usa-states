import pino from "pino";

const logger = pino({
  level: process.env.LOG_LEVEL || "info",
  transport:
    process.env.NODE_ENV !== "production"
      ? {
          target: "pino-pretty",
          options: {
            translateTime: "SYS:standard",
            colorize: true,
            ignore: "pid,hostname",
          },
        }
      : undefined,
});

export default logger;
