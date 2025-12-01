import prisma from "../lib/prisma.js";

export const orderService = {
  async getAllOrders() {
    return prisma.order.findMany({
      include: {
        items: true,
        user: true,
      },
    });
  },

  async createOrder(data) {
    return prisma.order.create({
      data,
      include: {
        items: true,
        user: true
      }
    });
  }
};
