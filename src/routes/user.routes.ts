import { Router } from "express";
import { authenticateToken } from "../middlewares/auth.middleware";
import { requireAdmin } from "../middlewares/admin.middleware";
import {
  handleBanUser,
  handleGetUserById,
  handleGetUsers,
  handleUnbanUser,
} from "../controllers/user.controller";

const router = Router();

// Use auth for all routes
router.use(authenticateToken);

router.get("/:id", handleGetUserById);
router.get("/", requireAdmin, handleGetUsers);
router.patch("/:id/ban", handleBanUser);
router.patch("/:id/unban", requireAdmin, handleUnbanUser);

export default router;
