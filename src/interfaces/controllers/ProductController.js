class ProductController {
  constructor(createProductUseCase, updatePriceUseCase) {
    this.createProductUseCase = createProductUseCase;
    this.updatePriceUseCase = updatePriceUseCase;
  }

  async createProduct(req, res) {
    try {
      const product = await this.createProductUseCase.execute(req.body);
      res.status(201).json(product);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async updatePrice(req, res) {
    try {
      const { id } = req.params;
      const { price } = req.body;

      const product = await this.updatePriceUseCase.execute(id, price);
      res.json(product);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

module.exports = ProductController;
