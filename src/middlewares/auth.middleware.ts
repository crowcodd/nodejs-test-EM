import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../utils/config";
import UsersProvider from "../providers/user.provider";
import type { User } from "../../generated/prisma";

export interface AuthRequest extends Request {
  user?: Partial<User>;
}

// Middleware for checking
// is user pass authentication
export const authenticateToken = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): void => {
  const authHeader = req.headers["authorization"];
  const token = authHeader;

  // Check is token present
  if (!token) {
    res.sendStatus(401);
    return;
  }

  // Verify token using secret from config
  jwt.verify(token, JWT_SECRET, async (err, user) => {
    if (err || !user.id) {
      res.sendStatus(401);
      return;
    }

    // Get user by ID
    const userData = await UsersProvider.getById(user.id as number);
    if (!userData) {
      res.sendStatus(401);
      return;
    }

    // Is user banned
    if (!userData.isActive) {
      res.status(403).json({ status: "Your account deactivated" });
      return;
    }

    // Add user to request obj
    req.user = userData;
    next();
  });
};
