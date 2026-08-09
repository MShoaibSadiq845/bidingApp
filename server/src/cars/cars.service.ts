import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Car, CarDocument } from './schemas/car.schema';
import { CreateCarDto } from './dto/create-car.dto';
import { BiddingGateway } from '../gateways/bidding.gateway';

@Injectable()
export class CarsService {
  constructor(
    @InjectModel(Car.name) private carModel: Model<CarDocument>,
    private biddingGateway: BiddingGateway,
  ) {}

  async create(createCarDto: CreateCarDto, sellerId: string): Promise<CarDocument> {
    const duration = createCarDto.durationHours || 72; // Default 3 days
    const endDate = new Date(Date.now() + duration * 60 * 60 * 1000);
    const lotNumber = `LOT-${Math.floor(100000 + Math.random() * 900000)}`;

    const carData: any = {
      ...createCarDto,
      currentBid: createCarDto.startingPrice,
      photos: createCarDto.photos && createCarDto.photos.length > 0 ? createCarDto.photos : [
        'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800'
      ],
      sellerId: new Types.ObjectId(sellerId),
      lotNumber,
      endDate,
      status: 'active',
    };

    const createdCars = await this.carModel.create([carData]);
    const car = createdCars[0];

    if (car) {
      // Realtime notification: Bid Start
      this.biddingGateway.notifyBidStart({
        id: car._id,
        title: car.title,
        startingPrice: car.startingPrice,
        category: car.category,
      });
    }

    return car;
  }

  async findAll(query: {
    search?: string;
    make?: string;
    model?: string;
    year?: number;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    status?: string;
  }) {
    const filter: any = {};

    if (query.status) {
      filter.status = query.status;
    }

    if (query.search) {
      filter.$or = [
        { title: { $regex: query.search, $options: 'i' } },
        { make: { $regex: query.search, $options: 'i' } },
        { model: { $regex: query.search, $options: 'i' } },
      ];
    }

    if (query.make) {
      filter.make = { $regex: query.make, $options: 'i' };
    }

    if (query.model) {
      filter.model = { $regex: query.model, $options: 'i' };
    }

    if (query.year) {
      filter.year = Number(query.year);
    }

    if (query.category && query.category !== 'all') {
      filter.category = { $regex: `^${query.category}$`, $options: 'i' };
    }

    if (query.minPrice !== undefined || query.maxPrice !== undefined) {
      filter.currentBid = {};
      if (query.minPrice !== undefined) filter.currentBid.$gte = Number(query.minPrice);
      if (query.maxPrice !== undefined) filter.currentBid.$lte = Number(query.maxPrice);
    }

    return this.carModel.find(filter).populate('sellerId', 'name email avatar').sort({ createdAt: -1 });
  }

  async findOne(id: string): Promise<CarDocument> {
    if (!Types.ObjectId.isValid(id)) {
      throw new NotFoundException('Invalid car ID format');
    }
    const car = await this.carModel
      .findById(id)
      .populate('sellerId', 'name email avatar')
      .populate('winnerId', 'name email avatar');
    if (!car) {
      throw new NotFoundException('Car auction not found');
    }
    return car;
  }

  async findBySeller(sellerId: string) {
    return this.carModel.find({ sellerId: new Types.ObjectId(sellerId) }).sort({ createdAt: -1 });
  }

  async getCategories() {
    const categories = await this.carModel.distinct('category');
    return categories;
  }

  async getFilterOptions() {
    const makes = await this.carModel.distinct('make');
    const models = await this.carModel.distinct('model');
    const categories = await this.carModel.distinct('category');
    const years = await this.carModel.distinct('year');
    return { makes, models, categories, years };
  }
}
