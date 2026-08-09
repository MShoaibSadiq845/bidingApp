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
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const payment_schema_1 = require("./schemas/payment.schema");
const car_schema_1 = require("../cars/schemas/car.schema");
const user_schema_1 = require("../users/schemas/user.schema");
const bidding_gateway_1 = require("../gateways/bidding.gateway");
let PaymentsService = class PaymentsService {
    constructor(paymentModel, carModel, userModel, biddingGateway) {
        this.paymentModel = paymentModel;
        this.carModel = carModel;
        this.userModel = userModel;
        this.biddingGateway = biddingGateway;
    }
    async processPayment(createPaymentDto, buyerId) {
        const { carId, amount } = createPaymentDto;
        if (!mongoose_2.Types.ObjectId.isValid(carId)) {
            throw new common_1.BadRequestException('Invalid car ID');
        }
        const car = await this.carModel.findById(carId);
        if (!car) {
            throw new common_1.NotFoundException('Car auction not found');
        }
        const buyer = await this.userModel.findById(buyerId);
        if (!buyer) {
            throw new common_1.NotFoundException('Buyer not found');
        }
        const transactionId = `TXN-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
        const winDate = car.winDate || new Date();
        const payment = await this.paymentModel.create({
            carId: new mongoose_2.Types.ObjectId(carId),
            buyerId: new mongoose_2.Types.ObjectId(buyerId),
            amount,
            lotNumber: car.lotNumber || `LOT-${Math.floor(100000 + Math.random() * 900000)}`,
            winDate,
            shippingStatus: 'ready_for_shipping',
            transactionId,
        });
        car.status = 'paid';
        car.shippingStatus = 'ready_for_shipping';
        car.winnerId = new mongoose_2.Types.ObjectId(buyerId);
        car.winDate = winDate;
        await car.save();
        this.biddingGateway.notifyBidWinner(carId, {
            carId,
            carTitle: car.title,
            winnerId: buyerId,
            winnerName: buyer.name,
            amount,
        });
        this.biddingGateway.notifyShippingUpdate(carId, {
            carId,
            shippingStatus: 'ready_for_shipping',
            step: 1,
            progress: 33,
        });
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
            }
            catch (err) {
                console.error('Error updating shipping status to in_transit:', err);
            }
        }, 15000);
        setTimeout(async () => {
            try {
                const c = await this.carModel.findById(carId);
                if (c) {
                    c.shippingStatus = 'delivered';
                    c.status = 'completed';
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
            }
            catch (err) {
                console.error('Error updating shipping status to delivered:', err);
            }
        }, 30000);
        return payment;
    }
    async getPaymentByCar(carId) {
        if (!mongoose_2.Types.ObjectId.isValid(carId)) {
            throw new common_1.BadRequestException('Invalid car ID');
        }
        const payment = await this.paymentModel.findOne({ carId: new mongoose_2.Types.ObjectId(carId) }).populate('buyerId', 'name email');
        return payment;
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(payment_schema_1.Payment.name)),
    __param(1, (0, mongoose_1.InjectModel)(car_schema_1.Car.name)),
    __param(2, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        bidding_gateway_1.BiddingGateway])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map