import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AdminController } from './admin.controller';
import { Car, CarSchema } from '../cars/schemas/car.schema';
import { Payment, PaymentSchema } from '../payments/schemas/payment.schema';
import { Contact, ContactSchema } from '../contacts/schemas/contact.schema';
import { GatewaysModule } from '../gateways/gateways.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Car.name, schema: CarSchema },
      { name: Payment.name, schema: PaymentSchema },
      { name: Contact.name, schema: ContactSchema },
    ]),
    GatewaysModule,
  ],
  controllers: [AdminController],
})
export class AdminModule {}
