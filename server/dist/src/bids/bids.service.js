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
exports.BidsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const bid_schema_1 = require("./schemas/bid.schema");
const car_schema_1 = require("../cars/schemas/car.schema");
const user_schema_1 = require("../users/schemas/user.schema");
const bidding_gateway_1 = require("../gateways/bidding.gateway");
let BidsService = class BidsService {
    constructor(bidModel, carModel, userModel, biddingGateway) {
        this.bidModel = bidModel;
        this.carModel = carModel;
        this.userModel = userModel;
        this.biddingGateway = biddingGateway;
    }
    async placeBid(createBidDto, bidderId) {
        const { carId, amount } = createBidDto;
        if (!mongoose_2.Types.ObjectId.isValid(carId)) {
            throw new common_1.BadRequestException('Invalid car ID');
        }
        const car = await this.carModel.findById(carId);
        if (!car) {
            throw new common_1.NotFoundException('Car auction not found');
        }
        if (car.sellerId.toString() === bidderId.toString()) {
            throw new common_1.BadRequestException('You cannot place a bid on your own uploaded car.');
        }
        if (car.status !== 'active') {
            throw new common_1.BadRequestException('This auction is no longer active.');
        }
        if (new Date() > new Date(car.endDate)) {
            car.status = 'ended';
            await car.save();
            throw new common_1.BadRequestException('This auction has ended.');
        }
        const minRequired = car.currentBid + (car.minIncrement || 100);
        if (amount < minRequired) {
            throw new common_1.BadRequestException(`Bid amount must be at least $${minRequired}`);
        }
        const user = await this.userModel.findById(bidderId);
        if (!user) {
            throw new common_1.NotFoundException('Bidder user not found');
        }
        const bid = await this.bidModel.create({
            carId: new mongoose_2.Types.ObjectId(carId),
            bidderId: new mongoose_2.Types.ObjectId(bidderId),
            bidderName: user.name,
            amount,
        });
        car.currentBid = amount;
        car.winnerId = new mongoose_2.Types.ObjectId(bidderId);
        await car.save();
        const bidData = {
            id: bid._id,
            carId,
            carTitle: car.title,
            bidderId,
            bidderName: user.name,
            amount,
            createdAt: bid['createdAt'],
        };
        this.biddingGateway.notifyNewBid(carId, bidData);
        return bid;
    }
    async getBidsForCar(carId) {
        if (!mongoose_2.Types.ObjectId.isValid(carId)) {
            throw new common_1.BadRequestException('Invalid car ID');
        }
        return this.bidModel
            .find({ carId: new mongoose_2.Types.ObjectId(carId) })
            .sort({ amount: -1 })
            .limit(20);
    }
    async getUserBids(userId) {
        const userBids = await this.bidModel.find({ bidderId: new mongoose_2.Types.ObjectId(userId) }).sort({ createdAt: -1 });
        const carIds = [...new Set(userBids.map((b) => b.carId.toString()))];
        const cars = await this.carModel.find({ _id: { $in: carIds.map((id) => new mongoose_2.Types.ObjectId(id)) } });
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
};
exports.BidsService = BidsService;
exports.BidsService = BidsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(bid_schema_1.Bid.name)),
    __param(1, (0, mongoose_1.InjectModel)(car_schema_1.Car.name)),
    __param(2, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        bidding_gateway_1.BiddingGateway])
], BidsService);
//# sourceMappingURL=bids.service.js.map