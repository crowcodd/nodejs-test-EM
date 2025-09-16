import prisma from "../utils/prisma";
import { Prisma } from "../../generated/prisma/client";

export default class UsersProvider {
  /**
   * Get user by ID
   * @param id - User ID
   * @returns Promise<User>
   */
  static async getById(id: number) {
    return await prisma.user.findUnique({ where: { id } });
  }

  /**
   * Get user by E-Mail
   * @param email - E-Mail value
   * @returns Promise<User>
   */
  static async getByEmail(email: string) {
    return await prisma.user.findUnique({ where: { email } });
  }

  /**
   * Get all users
   * @param skip - Offset value
   * @param take - Limit value
   * @returns Promise<User[]>
   */
  static async getAll(skip: number = 0, take: number = 10) {
    return await prisma.user.findMany({ take, skip });
  }

  /**
   * Create user
   * @param user - User data
   * @returns Promise<User>
   */
  static async create(user: Prisma.UserCreateInput) {
    return await prisma.user.create({ data: user });
  }

  /**
   * Update user data by ID
   * @param id - User ID
   * @param user - New user data
   * @returns Promise<User>
   */
  static async updateById(id: number, user: Prisma.UserUpdateInput) {
    return await prisma.user.update({ where: { id }, data: user });
  }

  /**
   * Update user data by E-Mail
   * @param email - User E-Mail
   * @param user - New user data
   * @returns Promise<User>
   */
  static async updateByEmail(email: string, user: Prisma.UserUpdateInput) {
    return await prisma.user.update({ where: { email }, data: user });
  }
}
