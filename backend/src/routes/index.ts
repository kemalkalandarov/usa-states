import { Router } from "express";
import health from "./health.js";
import states from "./states.js";
import state from "./state.js";

const router = Router();

router.use("/health", health);
router.use("/states", states);
router.use("/state", state);

export default router;
