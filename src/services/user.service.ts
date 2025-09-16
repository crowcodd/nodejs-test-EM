import bcrypt from "bcrypt";
import { Prisma } from "../../generated/prisma";
import UsersProvider from "../providers/user.provider";

export default class UserService {
  /**
   * New user registration
   * @param userData - User registration data
   * @returns Created user object
   */
  static async register(userData: Prisma.UserCreateInput) {
    const existingUser = await UsersProvider.getByEmail(userData.email);
    if (existingUser) {
      throw new Error("User with this email already exists");
    }

    // Hash password and save
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    return UsersProvider.create({
      ...userData,
      password: hashedPassword,
    });
  }

  /**
   * Update user data
   * Supported password update
   * @param id - User ID
   * @param userData - New user data
   * @returns Updated user object
   */
  static async updateUser(id: number, userData: Prisma.UserUpdateInput) {
    if (userData.password) {
      // If we update password
      // lets rehash it
      userData.password = await bcrypt.hash(userData.password, 10);
    }

    return UsersProvider.updateById(id, userData);
  }

  /**
   * Verify user input password
   * @param plainPassword - Plain text password
   * @param hashedPassword - Hashed bcrypt password
   * @returns Boolean
   */
  static async verifyPassword(
    plainPassword: string,
    hashedPassword: string,
  ): Promise<boolean> {
    return bcrypt.compare(plainPassword, hashedPassword);
  }
}
