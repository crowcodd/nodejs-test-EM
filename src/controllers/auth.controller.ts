import UserService from "../services/user.service";
import type { Request, Response } from "express";
import { parse } from "date-fns";
import UsersProvider from "../providers/user.provider";
import { generateToken } from "../utils/jwt";

// Router: User registration
export const handleRegister = async (req: Request, res: Response) => {
  try {
    const { body } = req;
    body.birthDate = parse(body.birthDate, "dd.MM.yyyy", new Date());
    const user = await UserService.register(req.body);
    res.status(201).json(user);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// Router: User authentication
export const handleAuthentication = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // Verify is user exists
    const user = await UsersProvider.getByEmail(email);
    if (!user) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    // Validate user password
    const isValidPassword = await UserService.verifyPassword(
      password,
      user.password,
    );
    if (!isValidPassword) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    // Validate is user not banned
    if (!user.isActive) {
      res.status(403).json({ error: "Your account deactivated" });
      return;
    }

    // Generate new JWT-token
    const token = generateToken({
      id: user.id,
    });

    // Return token
    res.json({ token });
  } catch (error: any) {
    res.status(500).json({ error: "Internal server error" });
  }
};
