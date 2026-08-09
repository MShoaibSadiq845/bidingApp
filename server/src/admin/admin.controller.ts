import { Controller, Get, Patch, Param, Body, UseGuards, Request, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Car, CarDocument } from '../cars/schemas/car.schema';
import { Payment, PaymentDocument } from '../payments/schemas/payment.schema';
import { Contact, ContactDocument } from '../contacts/schemas/contact.schema';
import { BiddingGateway } from '../gateways/bidding.gateway';

@Controller('admin')
@UseGuards(JwtAuthGuard)
export class AdminController {
  constructor(
    @InjectModel(Car.name) private carModel: Model<CarDocument>,
    @InjectModel(Payment.name) private paymentModel: Model<PaymentDocument>,
    @InjectModel(Contact.name) private contactModel: Model<ContactDocument>,
    private biddingGateway: BiddingGateway,
  ) {}

  private checkAdmin(req: any) {
    if (req.user?.role !== 'admin') {
      throw new ForbiddenException('Admin access required');
    }
  }

  /** GET /admin/won-auctions — list all paid/completed auctions with user + payment info */
  @Get('won-auctions')
  async getWonAuctions(@Request() req: any) {
    this.checkAdmin(req);
    const cars = await this.carModel
      .find({ status: { $in: ['paid', 'completed', 'ended'] }, winnerId: { $ne: null } })
      .populate('sellerId', 'name email')
      .populate('winnerId', 'name email phone')
      .sort({ updatedAt: -1 });

    const carIds = cars.map((c) => (c as any)._id);
    const payments = await this.paymentModel.find({ carId: { $in: carIds } });

    return cars.map((car) => {
      const payment = payments.find((p) => p.carId.toString() === (car as any)._id.toString());
      return {
        car: {
          _id: (car as any)._id,
          title: car.title,
          make: car.make,
          model: car.model,
          year: car.year,
          status: car.status,
          shippingStatus: car.shippingStatus,
          currentBid: car.currentBid,
          photos: car.photos,
          lotNumber: car.lotNumber,
        },
        winner: car.winnerId,
        seller: car.sellerId,
        payment: payment
          ? {
              _id: (payment as any)._id,
              amount: payment.amount,
              shippingStatus: payment.shippingStatus,
              transactionId: payment.transactionId,
              winDate: payment.winDate,
            }
          : null,
      };
    });
  }

  /** PATCH /admin/shipping/:carId — update shipping status */
  @Patch('shipping/:carId')
  async updateShipping(
    @Param('carId') carId: string,
    @Body() body: { shippingStatus: string },
    @Request() req: any,
  ) {
    this.checkAdmin(req);
    const { shippingStatus } = body;
    const validStatuses = ['ready_for_shipping', 'in_transit', 'delivered'];
    if (!validStatuses.includes(shippingStatus)) {
      throw new ForbiddenException('Invalid shipping status');
    }

    const car = await this.carModel.findByIdAndUpdate(
      carId,
      { $set: { shippingStatus } },
      { new: true },
    );

    // Also update payment record
    await this.paymentModel.findOneAndUpdate(
      { carId: new Types.ObjectId(carId) },
      { $set: { shippingStatus } },
    );

    // Broadcast real-time shipping update
    try {
      const stepMap: Record<string, { step: number; progress: number }> = {
        ready_for_shipping: { step: 1, progress: 33 },
        in_transit: { step: 2, progress: 66 },
        delivered: { step: 3, progress: 100 },
      };
      this.biddingGateway.notifyShippingUpdate(carId, {
        carId,
        shippingStatus,
        ...stepMap[shippingStatus],
      });
    } catch {}

    return { message: 'Shipping status updated', shippingStatus, car };
  }

  /** GET /admin/contacts — list all contact messages */
  @Get('contacts')
  async getContacts(@Request() req: any) {
    this.checkAdmin(req);
    return this.contactModel.find().sort({ createdAt: -1 });
  }
}
