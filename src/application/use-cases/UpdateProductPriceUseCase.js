class UpdateProductPriceUseCase {
  constructor(productService) {
    this.productService = productService;
  }

  async execute(productId, newPrice) {
    return await this.productService.updateProductPrice(productId, newPrice);
  }
}

module.exports = UpdateProductPriceUseCase;
