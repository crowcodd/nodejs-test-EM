import type { Response, NextFunction } from "express";
import type { AuthRequest } from "./auth.middleware";

// Middleware for checking
// is user can access this resource
// as admin
export const requireAdmin = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): void => {
  if (req.user?.role !== "ADMIN") {
    res.status(403).json({ error: "Admin access required" });
    return;
  }
  next();
};
