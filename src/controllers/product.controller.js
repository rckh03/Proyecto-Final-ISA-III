import { productService } from "../services/product.service.js";

export const productController = {

  async getProducts(req, res) {
    try {
      const products = await productService.getAll();
      res.json(products);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getProduct(req, res) {
    try {
      const product = await productService.getById(Number(req.params.id));
      if (!product) return res.status(404).json({ error: "Product not found" });

      res.json(product);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async createProduct(req, res) {
    try {
      const { name, description, price, stock, image } = req.body;

      const product = await productService.create({
        name,
        description,
        price,
        stock,
        image,
      });

      res.status(201).json(product);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async updateProduct(req, res) {
    try {
      const id = Number(req.params.id);
      const data = req.body;

      const product = await productService.update(id, data);

      res.json(product);

    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async deleteProduct(req, res) {
    try {
      const id = Number(req.params.id);
      await productService.remove(id);
      res.json({ message: "Product deleted" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};
