import { Router, type Response } from "express";
import db from "../db.js";

const router = Router();

interface Health {
  status: "ok";
  time: string;
}

router.get("/", async (_req, res: Response<Health>) => {
  const result = await db.query("SELECT NOW()");
  return res.json({
    status: "ok",
    time: result.rows[0].now,
  });
});

export default router;
