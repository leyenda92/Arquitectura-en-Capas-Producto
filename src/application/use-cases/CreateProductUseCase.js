class CreateProductUseCase {
  constructor(productService) {
    this.productService = productService;
  }

  async execute(productData) {
    return await this.productService.createProduct(productData);
  }
}

module.exports = CreateProductUseCase;
