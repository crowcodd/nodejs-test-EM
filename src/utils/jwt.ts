import jwt from "jsonwebtoken";
import { JWT_SECRET } from "./config";

/**
 * Generate JWT from payload
 * @param payload - payload adta
 * @returns string
 */
export const generateToken = (payload: { id: number }): string => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "24h" });
};
