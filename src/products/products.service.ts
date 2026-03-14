import { Injectable, NotFoundException } from '@nestjs/common';
import { ProductRepository } from './repository/product.repository';
import { CreateProductDto } from './dto/create-product.dto';
import { Product } from './model/product.model';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class ProductsService {
  // Inyectamos el repositorio para que el servicio pueda usarlo.
  constructor(private readonly productRepository: ProductRepository) {}

  create(createProductDto: CreateProductDto): Product {
    const newProduct: Product = {
      id: uuidv4(), // Generamos un ID único.
      ...createProductDto,
    };
    return this.productRepository.add(newProduct);
  }

  findAll(): Product[] {
    return this.productRepository.findAll();
  }

  findOne(id: string): Product {
    const product = this.productRepository.findById(id);
    if (!product) {
      // Si el repositorio devuelve null, lanzamos un error 404.
      throw new NotFoundException(`Product with ID "${id}" not found`);
    }
    return product;
  }

  remove(id: string): Product {
    const product = this.productRepository.deleteById(id);
    if (!product) {
      throw new NotFoundException(`Product with ID "${id}" not found`);
    }
    return product;
  }
}