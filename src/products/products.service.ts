import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { successResponse } from '../common/success-response.util';
import { errorResponse } from '../common/error-response.util';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  async scanBarcode(barcode: string) {
    const product = await this.productRepository.findOne({ where: { barcode } });
    if (!product) {
      return { message: 'Product not found' };
    }
    return successResponse({
      code: 200,
      data: product.toJSON(),
    });
  }

  async createProduct(createProductDto: CreateProductDto) {
    // Validate required fields
    const requiredFields = ['barcode', 'name', 'category', 'current_stock'];
    for (const field of requiredFields) {
      if (!createProductDto[field]) {
        return errorResponse({
          code: 404,
          message: `Product with barcode ${createProductDto.barcode || '[barcode missing]'} not registered`,
          reason: `Missing or invalid field: ${field}`,
          actions: [
            {
              action: 'register_product',
              method: 'POST',
              url: '/api/products',
              required_fields: ['barcode', 'name', 'category']
            }
          ]
        });
      }
    }
    // Set defaults if not provided
    const now = new Date().toISOString();
    const product = this.productRepository.create({
      ...createProductDto,
      sku: createProductDto.sku || `SKU${createProductDto.barcode}`,
      status: createProductDto.status || 'in_stock',
      currency: createProductDto.currency || 'USD',
      last_updated: createProductDto.last_updated || now,
      created_date: new Date(),
    });
    try {
      const saved = await this.productRepository.save(product);
      return successResponse({
        code: 201,
        data: saved.toJSON(),
        message: 'Product created successfully',
      });
    } catch (error) {
      // Check for duplicate key error (unique constraint violation)
      if (error.code === '23505') {
        // Find which field caused the conflict if possible
        let conflictField = 'unique field';
        if (error.detail && error.detail.includes('barcode')) conflictField = 'barcode';
        else if (error.detail && error.detail.includes('sku')) conflictField = 'sku';
        else if (error.detail && error.detail.includes('product_code')) conflictField = 'product_code';
        return errorResponse({
          code: 409,
          message: `Duplicate value for ${conflictField}`,
          reason: error.detail || 'Unique constraint violation',
          actions: [
            {
              action: 'check_existing_product',
              method: 'GET',
              url: '/api/products/scan?barcode=' + createProductDto.barcode,
            }
          ]
        });
      }
      throw error;
    }
  }
}
