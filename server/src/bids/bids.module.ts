import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BidsService } from './bids.service';
import { BidsController } from './bids.controller';
import { Bid, BidSchema } from './schemas/bid.schema';
import { Car, CarSchema } from '../cars/schemas/car.schema';
import { User, UserSchema } from '../users/schemas/user.schema';
import { GatewaysModule } from '../gateways/gateways.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Bid.name, schema: BidSchema },
      { name: Car.name, schema: CarSchema },
      { name: User.name, schema: UserSchema },
    ]),
    GatewaysModule,
  ],
  controllers: [BidsController],
  providers: [BidsService],
  exports: [BidsService],
})
export class BidsModule {}
