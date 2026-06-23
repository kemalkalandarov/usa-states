import express from "express";
import cors from "cors";
import helmet from "helmet";
import { pinoHttp } from "pino-http";
import logger from "./logger.js";
import db from "./db.js";
import routes from "./routes/index.js";
import { AppError, errorMiddleware } from "./error.js";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  pinoHttp({
    logger,
    customLogLevel: (_req, res) => {
      if (res.statusCode >= 500) return "error";
      if (res.statusCode >= 400) return "warn";
      return "info";
    },
  }),
);

app.use("/", routes);

app.use((req, _res, _next) => {
  throw new AppError(`Route not found: ${req.originalUrl}`, 404);
});

app.use(errorMiddleware);

const port = process.env.PORT || 3100;
app.listen(port, () => {
  logger.info(`Server running on port ${port}`);
});

if (process.env.NODE_ENV === "production") {
  function shutdown() {
    logger.info("Shutting down...");
    db.end();
  }

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}
