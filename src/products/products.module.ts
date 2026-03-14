import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { ProductRepository } from './repository/product.repository';

@Module({
  controllers: [ProductsController],
  // Registramos Service y Repository como 'providers' para que NestJS
  // pueda manejar su instanciación e inyección de dependencias.
  providers: [ProductsService, ProductRepository],
})
export class ProductsModule {}