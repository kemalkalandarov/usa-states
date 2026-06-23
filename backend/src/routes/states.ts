import { Router, type Response } from "express";
import db from "../db.js";
import type { State } from "../types.js";

const router = Router();

router.get("/", async (_req, res: Response<State[]>) => {
  const result = await db.query<State>(
    "SELECT id, state, counties, population FROM states",
  );
  return res.send(result.rows);
});

export default router;
