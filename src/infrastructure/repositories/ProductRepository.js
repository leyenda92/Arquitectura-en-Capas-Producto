class ProductRepository {
  constructor(database) {
    this.db = database;
  }

  async findById(id) {
    return await this.db.products.find(p => p.id === id);
  }

  async save(product) {
    if (product.id) {
      // Update
      await this.db.products.update(product);
    } else {
      // Insert
      product.id = Date.now();
      await this.db.products.insert(product);
    }
    return product;
  }
}