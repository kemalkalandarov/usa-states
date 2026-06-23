import type { Request, Response, NextFunction } from "express";
import { z } from "zod";
import logger from "./logger.js";

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly details?: unknown;

  constructor(message: string, statusCode = 500, details?: unknown) {
    super(message);

    this.statusCode = statusCode;
    this.details = details;

    Error.captureStackTrace(this, this.constructor);
  }
}

interface ErrorResponse {
  status: "error";
  message: string;
  details?: unknown;
}

export function errorMiddleware(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  logger.error(err);

  let error: AppError;

  if (err instanceof z.ZodError) {
    error = new AppError(
      "Invalid request parameters",
      400,
      z.treeifyError(err),
    );
  } else if (err instanceof AppError) {
    error = err;
  } else {
    error = new AppError("Internal Server Error", 500);
  }

  const response: ErrorResponse = {
    status: "error",
    message: error.message,
  };

  if (error.details) {
    response.details = error.details;
  }

  return res.status(error.statusCode).json(response);
}
