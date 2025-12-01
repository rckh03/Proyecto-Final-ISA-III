import prisma from "../lib/prisma.js";

export const productService = {
  // Get all products
  async getAll() {
    return prisma.product.findMany();
  },

  // Get product by ID
  async getById(id) {
    return prisma.product.findUnique({
      where: { id },
    });
  },

  // Create a new product
  async create(data) {
    return prisma.product.create({
      data,
    });
  },

  // Update product by ID
  async update(id, data) {
    return prisma.product.update({
      where: { id },
      data,
    });
  },

  // Delete product
  async remove(id) {
    return prisma.product.delete({
      where: { id },
    });
  }
};
