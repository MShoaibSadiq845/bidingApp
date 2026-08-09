import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CarsService } from './cars.service';
import { CarsController } from './cars.controller';
import { Car, CarSchema } from './schemas/car.schema';
import { GatewaysModule } from '../gateways/gateways.module';
import { CloudinaryModule } from '../cloudinary/cloudinary.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Car.name, schema: CarSchema }]),
    GatewaysModule,
    CloudinaryModule,
  ],
  controllers: [CarsController],
  providers: [CarsService],
  exports: [CarsService, MongooseModule],
})
export class CarsModule {}
