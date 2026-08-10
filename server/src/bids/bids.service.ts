import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Bid, BidDocument } from './schemas/bid.schema';
import { Car, CarDocument } from '../cars/schemas/car.schema';
import { User, UserDocument } from '../users/schemas/user.schema';
import { CreateBidDto } from './dto/create-bid.dto';
import { BiddingGateway } from '../gateways/bidding.gateway';

@Injectable()
export class BidsService {
  constructor(
    @InjectModel(Bid.name) private bidModel: Model<BidDocument>,
    @InjectModel(Car.name) private carModel: Model<CarDocument>,
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private biddingGateway: BiddingGateway,
  ) { }

  async placeBid(createBidDto: CreateBidDto, bidderId: string) {
    const { carId, amount } = createBidDto;

    if (!Types.ObjectId.isValid(carId)) {
      throw new BadRequestException('Invalid car ID');
    }

    const car = await this.carModel.findById(carId);
    if (!car) {
      throw new NotFoundException('Car auction not found');
    }

    // Server-side validation: A user cannot bid on their own uploaded car
    if (car.sellerId.toString() === bidderId.toString()) {
      throw new BadRequestException('You cannot place a bid on your own uploaded car.');
    }

    if (car.status !== 'active') {
      throw new BadRequestException('This auction is no longer active.');
    }

    if (new Date() > new Date(car.endDate)) {
      car.status = 'ended';
      await car.save({ validateBeforeSave: false });
      throw new BadRequestException('This auction has ended.');
    }

    const minRequired = car.currentBid + (car.minIncrement || 100);
    if (amount < minRequired) {
      throw new BadRequestException(`Bid amount must be at least $${minRequired}`);
    }

    const user = await this.userModel.findById(bidderId);
    if (!user) {
      throw new NotFoundException('Bidder user not found');
    }

    // Save bid document
    const bidderName = user.name || user['fullName'] || 'Anonymous';

    const bid = await this.bidModel.create({
      carId: new Types.ObjectId(carId),
      bidderId: new Types.ObjectId(bidderId),
      bidderName,
      amount,
    });

    // Update car current bid and winnerId (validateBeforeSave added to bypass missing legacy schema fields)
    car.currentBid = amount;
    car.winnerId = new Types.ObjectId(bidderId);
    await car.save({ validateBeforeSave: false });

    const bidData = {
      id: (bid as any)._id,
      carId,
      carTitle: car.title,
      bidderId,
      bidderName,
      amount,
      createdAt: (bid as any).createdAt || new Date(),
      // Include current winner + current bid so clients can update statuses in real-time
      winnerId: car.winnerId ? car.winnerId.toString() : bidderId,
      currentBid: car.currentBid,
    };

    // Emit real-time update via Socket.IO (wrapped so socket errors don't crash bid)
    try {
      this.biddingGateway.notifyNewBid(carId, bidData);
    } catch (socketErr) {
      // non-fatal: bid was already saved
    }

    return bid;
  }

  async getBidsForCar(carId: string) {
    if (!Types.ObjectId.isValid(carId)) {
      throw new BadRequestException('Invalid car ID');
    }
    return this.bidModel
      .find({ carId: new Types.ObjectId(carId) })
      .sort({ amount: -1 })
      .limit(20);
  }

  async getUserBids(userId: string) {
    const userBids = await this.bidModel.find({ bidderId: new Types.ObjectId(userId) }).sort({ createdAt: -1 });
    const carIds = [...new Set(userBids.map((b) => b.carId.toString()))];

    const cars = await this.carModel.find({ _id: { $in: carIds.map((id) => new Types.ObjectId(id)) } });

    // Map highest bid per car for this user
    return cars.map((car) => {
      const myHighestBid = userBids
        .filter((b) => b.carId.toString() === car._id.toString())
        .reduce((max, b) => (b.amount > max ? b.amount : max), 0);
      return {
        car,
        myBidAmount: myHighestBid,
        isHighestBidder: car.winnerId?.toString() === userId.toString(),
      };
    });
  }
}