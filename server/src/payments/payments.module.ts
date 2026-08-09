import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PaymentsService } from './payments.service';
import { PaymentsController } from './payments.controller';
import { Payment, PaymentSchema } from './schemas/payment.schema';
import { Car, CarSchema } from '../cars/schemas/car.schema';
import { User, UserSchema } from '../users/schemas/user.schema';
import { GatewaysModule } from '../gateways/gateways.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Payment.name, schema: PaymentSchema },
      { name: Car.name, schema: CarSchema },
      { name: User.name, schema: UserSchema },
    ]),
    GatewaysModule,
  ],
  controllers: [PaymentsController],
  providers: [PaymentsService],
  exports: [PaymentsService],
})
export class PaymentsModule {}
