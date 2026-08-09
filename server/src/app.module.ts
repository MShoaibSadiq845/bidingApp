import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { GatewaysModule } from './gateways/gateways.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { CarsModule } from './cars/cars.module';
import { BidsModule } from './bids/bids.module';
import { PaymentsModule } from './payments/payments.module';
import { CloudinaryModule } from './cloudinary/cloudinary.module';
import { ContactsModule } from './contacts/contacts.module';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('MONGODB_URI') || 'mongodb://localhost:27017/biddingApp',
      }),
    }),
    // GatewaysModule MUST be first — CarsModule, BidsModule & PaymentsModule all inject BiddingGateway
    GatewaysModule,
    CloudinaryModule,
    AuthModule,
    UsersModule,
    CarsModule,
    BidsModule,
    PaymentsModule,
    ContactsModule,
    AdminModule,
  ],
})
export class AppModule {}

