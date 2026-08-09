"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CarsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const car_schema_1 = require("./schemas/car.schema");
const bidding_gateway_1 = require("../gateways/bidding.gateway");
let CarsService = class CarsService {
    constructor(carModel, biddingGateway) {
        this.carModel = carModel;
        this.biddingGateway = biddingGateway;
    }
    async create(createCarDto, sellerId) {
        const duration = createCarDto.durationHours || 72;
        const endDate = new Date(Date.now() + duration * 60 * 60 * 1000);
        const lotNumber = `LOT-${Math.floor(100000 + Math.random() * 900000)}`;
        const carData = {
            ...createCarDto,
            currentBid: createCarDto.startingPrice,
            photos: createCarDto.photos && createCarDto.photos.length > 0 ? createCarDto.photos : [
                'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800'
            ],
            sellerId: new mongoose_2.Types.ObjectId(sellerId),
            lotNumber,
            endDate,
            status: 'active',
        };
        const createdCars = await this.carModel.create([carData]);
        const car = createdCars[0];
        if (car) {
            this.biddingGateway.notifyBidStart({
                id: car._id,
                title: car.title,
                startingPrice: car.startingPrice,
                category: car.category,
            });
        }
        return car;
    }
    async findAll(query) {
        const filter = {};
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
            if (query.minPrice !== undefined)
                filter.currentBid.$gte = Number(query.minPrice);
            if (query.maxPrice !== undefined)
                filter.currentBid.$lte = Number(query.maxPrice);
        }
        return this.carModel.find(filter).populate('sellerId', 'name email avatar').sort({ createdAt: -1 });
    }
    async findOne(id) {
        if (!mongoose_2.Types.ObjectId.isValid(id)) {
            throw new common_1.NotFoundException('Invalid car ID format');
        }
        const car = await this.carModel
            .findById(id)
            .populate('sellerId', 'name email avatar')
            .populate('winnerId', 'name email avatar');
        if (!car) {
            throw new common_1.NotFoundException('Car auction not found');
        }
        return car;
    }
    async findBySeller(sellerId) {
        return this.carModel.find({ sellerId: new mongoose_2.Types.ObjectId(sellerId) }).sort({ createdAt: -1 });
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
};
exports.CarsService = CarsService;
exports.CarsService = CarsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(car_schema_1.Car.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        bidding_gateway_1.BiddingGateway])
], CarsService);
//# sourceMappingURL=cars.service.js.map