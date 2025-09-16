import { type Response, type Request } from "express";
import type { AuthRequest } from "../middlewares/auth.middleware";
import UsersProvider from "../providers/user.provider";
import UserService from "../services/user.service";

/**
 * Router: Get user by ID
 */
export const handleGetUserById = async (req: AuthRequest, res: Response) => {
  try {
    const userId = parseInt(req.params.id);
    const requestingUserId = req.user?.id;
    const requestingUserRole = req.user?.role;

    // Check user rights
    if (requestingUserRole !== "ADMIN" && requestingUserId !== userId) {
      res.status(403).json({ error: "Access denied" });
      return;
    }

    // Get user data
    const user = await UsersProvider.getById(userId);
    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }

    // Return user data
    res.json(user);
  } catch (error: any) {
    res.status(500).json({ error: "Internal server error" });
  }
};

/**
 * Router: Get users list
 */
export const handleGetUsers = async (req: AuthRequest, res: Response) => {
  try {
    const skip = parseInt(req.query.skip as string) || 0;
    const take = parseInt(req.query.take as string) || 10;

    const users = await UsersProvider.getAll(skip, take);
    res.json(users);
  } catch (error: any) {
    res.status(500).json({ error: "Internal server error" });
  }
};

/**
 * Router: Ban user
 */
export const handleBanUser = async (req: AuthRequest, res: Response) => {
  try {
    const userId = parseInt(req.params.id);
    const requestingUserId = req.user?.id;
    const requestingUserRole = req.user?.role;

    // Check permissions
    if (requestingUserRole !== "ADMIN" && requestingUserId !== userId) {
      res.status(403).json({ error: "Access denied" });
      return;
    }

    const blockedUser = await UserService.updateUser(userId, {
      isActive: false,
    });
    res.json(blockedUser);
  } catch (error: any) {
    res.status(500).json({ error: "Internal server error" });
  }
};

/**
 * Router: Unban user
 */
export const handleUnbanUser = async (req: AuthRequest, res: Response) => {
  try {
    const userId = parseInt(req.params.id);
    const unblockedUser = await UserService.updateUser(userId, {
      isActive: true,
    });
    res.json(unblockedUser);
  } catch (error: any) {
    res.status(500).json({ error: "Internal server error" });
  }
};
