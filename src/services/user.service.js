import prisma from "../lib/prisma.js";
import bcrypt from 'bcryptjs';

export const userService = {
  async getAllUsers() {
    return await prisma.user.findMany({
        include: {orders: true}
      });
  },

  async createUser(data) {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    return await prisma.user.create({ 
      data: {
        ...data,
        password: hashedPassword
      } 
    });
  },

  async getUserById(id){
    return prisma.user.findUnique({
      where: {id: Number(id)},
      include: {orders: true}
    })
  },

  async updateUser(id, data){
    return prisma.user.update({
      where: {id: Number(id)},
      data
    });
  },

  async deleteUser(id){
    return prisma.user.delete({
      where: {id: Number(id)} // Fixed: was just 'id' which is wrong for findUnique/delete where clause usually expects an object or id directly if configured but prisma expects where: { id: ... }
    });
  }
};