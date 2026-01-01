const ProductRepository = require('./repositories/ProductRepository');
const ProductService = require('../domain/services/ProductService');
const CreateProductUseCase = require('../application/use-cases/CreateProductUseCase');
const UpdateProductPriceUseCase = require('../application/use-cases/UpdateProductPriceUseCase');
const ProductController = require('../interfaces/controllers/ProductController');

// Mock DB
const database = {
  products: {
    data: [],
    find: async (fn) => database.products.data.find(fn),
    insert: async (p) => database.products.data.push(p),
    update: async (p) => {
      const index = database.products.data.findIndex(x => x.id === p.id);
      database.products.data[index] = p;
    }
  }
};

const categoryValidator = {
  validate(category) {
    if (!category) throw new Error('Categoría requerida');
  }
};

const productRepository = new ProductRepository(database);
const productService = new ProductService(productRepository, categoryValidator);

const createProductUseCase = new CreateProductUseCase(productService);
const updateProductPriceUseCase = new UpdateProductPriceUseCase(productService);

const productController = new ProductController(
  createProductUseCase,
  updateProductPriceUseCase
);

module.exports = productController;
