import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Payment, PaymentDocument } from './schemas/payment.schema';
import { Car, CarDocument } from '../cars/schemas/car.schema';
import { User, UserDocument } from '../users/schemas/user.schema';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { BiddingGateway } from '../gateways/bidding.gateway';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectModel(Payment.name) private paymentModel: Model<PaymentDocument>,
    @InjectModel(Car.name) private carModel: Model<CarDocument>,
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private biddingGateway: BiddingGateway,
  ) {}

  async processPayment(createPaymentDto: CreatePaymentDto, buyerId: string) {
    const { carId, amount } = createPaymentDto;

    if (!Types.ObjectId.isValid(carId)) {
      throw new BadRequestException('Invalid car ID');
    }

    const car = await this.carModel.findById(carId);
    if (!car) {
      throw new NotFoundException('Car auction not found');
    }

    const buyer = await this.userModel.findById(buyerId);
    if (!buyer) {
      throw new NotFoundException('Buyer not found');
    }

    const transactionId = `TXN-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const winDate = car.winDate || new Date();

    const payment = await this.paymentModel.create({
      carId: new Types.ObjectId(carId),
      buyerId: new Types.ObjectId(buyerId),
      amount,
      lotNumber: car.lotNumber || `LOT-${Math.floor(100000 + Math.random() * 900000)}`,
      winDate,
      shippingStatus: 'ready_for_shipping',
      transactionId,
    });

    // Update car status to paid and shippingStatus to ready_for_shipping
    car.status = 'paid';
    car.shippingStatus = 'ready_for_shipping';
    car.winnerId = new Types.ObjectId(buyerId);
    car.winDate = winDate;
    await car.save();

    // Notify bid winner via Socket.IO
    this.biddingGateway.notifyBidWinner(carId, {
      carId,
      carTitle: car.title,
      winnerId: buyerId,
      winnerName: buyer.name,
      amount,
    });

    // Broadcast initial shipping status
    this.biddingGateway.notifyShippingUpdate(carId, {
      carId,
      shippingStatus: 'ready_for_shipping',
      step: 1,
      progress: 33,
    });

    // Start auto progress timer (Stage 2: in_transit after 15s)
    setTimeout(async () => {
      try {
        const c = await this.carModel.findById(carId);
        if (c) {
          c.shippingStatus = 'in_transit';
          await c.save();
          this.biddingGateway.notifyShippingUpdate(carId, {
            carId,
            shippingStatus: 'in_transit',
            step: 2,
            progress: 66,
          });
        }
      } catch (err) {
        console.error('Error updating shipping status to in_transit:', err);
      }
    }, 15000);

    // Stage 3: delivered after 30s -> mark auction completed!
    setTimeout(async () => {
      try {
        const c = await this.carModel.findById(carId);
        if (c) {
          c.shippingStatus = 'delivered';
          c.status = 'completed'; // Mark auction completed when delivered
          await c.save();

          this.biddingGateway.notifyShippingUpdate(carId, {
            carId,
            shippingStatus: 'delivered',
            step: 3,
            progress: 100,
          });

          this.biddingGateway.notifyBidEnded(carId, {
            id: carId,
            title: c.title,
            status: 'completed',
          });
        }
      } catch (err) {
        console.error('Error updating shipping status to delivered:', err);
      }
    }, 30000);

    return payment;
  }

  async getPaymentByCar(carId: string) {
    if (!Types.ObjectId.isValid(carId)) {
      throw new BadRequestException('Invalid car ID');
    }
    const payment = await this.paymentModel.findOne({ carId: new Types.ObjectId(carId) }).populate('buyerId', 'name email');
    return payment;
  }
}
