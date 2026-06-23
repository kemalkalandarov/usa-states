import { Router, type Response } from "express";
import { z } from "zod";
import db from "../db.js";
import type { County, StateDetails } from "../types.js";
import { AppError } from "../error.js";

const router = Router();

const stateParamsSchema = z.object({
  state: z
    .string()
    .min(1)
    .max(100)
    .transform(val => val.replace(/\+/g, " ").trim())
    .refine(val => /^[a-zA-Z\s]+$/.test(val), {
      message: "State name contains invalid characters",
    }),
});

router.get("/:state", async (req, res: Response<StateDetails>) => {
  const { state } = stateParamsSchema.parse(req.params);
  const [aggregatedStateResult, countiesResult] = await Promise.all([
    db.query<Omit<StateDetails, "counties_list">>(
      `
      SELECT
        s.id,
        s.state,
        s.counties,
        s.population,
        COUNT(c.id)::int as counted_counties,
        COALESCE(SUM(c.population), 0)::int as counted_population
      FROM states s 
      LEFT JOIN counties c on s.id = c.state_id
      WHERE s.state = $1
      GROUP BY s.id
    `,
      [state],
    ),
    db.query<County>(
      `
      SELECT id, county, population
      FROM counties
      WHERE state_id = (
        SELECT id FROM states WHERE state = $1
      )
    `,
      [state],
    ),
  ]);

  const aggregatedState = aggregatedStateResult.rows[0];
  if (!aggregatedState) {
    throw new AppError("State not found", 404);
  }

  return res.json({
    ...aggregatedState,
    counties_list: countiesResult.rows,
  });
});

export default router;
