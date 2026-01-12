import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { getAccounts, getTransactions, transfer, me } from "../controllers/bank.controller.js";

const router = Router();

router.get("/me", requireAuth, me);
router.get("/accounts", requireAuth, getAccounts);
router.get("/transactions", requireAuth, getTransactions);
router.post("/transfers", requireAuth, transfer);

export default router;
