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
exports.BiddingGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
const common_1 = require("@nestjs/common");
let BiddingGateway = class BiddingGateway {
    constructor() {
        this.logger = new common_1.Logger('BiddingGateway');
    }
    afterInit(server) {
        this.logger.log('Socket.IO BiddingGateway initialized');
    }
    handleConnection(client) {
        this.logger.log(`Client connected: ${client.id}`);
    }
    handleDisconnect(client) {
        this.logger.log(`Client disconnected: ${client.id}`);
    }
    handleJoinCar(data, client) {
        if (data && data.carId) {
            client.join(`car_${data.carId}`);
            this.logger.log(`Client ${client.id} joined room car_${data.carId}`);
        }
    }
    handleLeaveCar(data, client) {
        if (data && data.carId) {
            client.leave(`car_${data.carId}`);
            this.logger.log(`Client ${client.id} left room car_${data.carId}`);
        }
    }
    notifyNewBid(carId, bidData) {
        this.server.to(`car_${carId}`).emit('bid_updated', bidData);
        this.server.emit('notification', {
            type: 'new_bid',
            message: `🔔 New Bid placed: $${bidData.amount} on ${bidData.carTitle || 'an auction'}!`,
            data: bidData,
        });
    }
    notifyBidStart(carData) {
        this.server.emit('notification', {
            type: 'bid_start',
            message: `🔔 New Auction Started: ${carData.title} at $${carData.startingPrice}!`,
            data: carData,
        });
    }
    notifyBidWinner(carId, winnerData) {
        this.server.to(`car_${carId}`).emit('bid_winner', winnerData);
        this.server.emit('notification', {
            type: 'bid_winner',
            message: `🏆 Auction Won! ${winnerData.winnerName} won ${winnerData.carTitle} for $${winnerData.amount}!`,
            data: winnerData,
        });
    }
    notifyBidEnded(carId, carData) {
        this.server.to(`car_${carId}`).emit('bid_ended', carData);
        this.server.emit('notification', {
            type: 'bid_ended',
            message: `🔔 Auction Closed: ${carData.title} has ended.`,
            data: carData,
        });
    }
    notifyShippingUpdate(carId, shippingData) {
        this.server.to(`car_${carId}`).emit('shipping_update', shippingData);
    }
};
exports.BiddingGateway = BiddingGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], BiddingGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('joinCar'),
    __param(0, (0, websockets_1.MessageBody)()),
    __param(1, (0, websockets_1.ConnectedSocket)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, socket_io_1.Socket]),
    __metadata("design:returntype", void 0)
], BiddingGateway.prototype, "handleJoinCar", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('leaveCar'),
    __param(0, (0, websockets_1.MessageBody)()),
    __param(1, (0, websockets_1.ConnectedSocket)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, socket_io_1.Socket]),
    __metadata("design:returntype", void 0)
], BiddingGateway.prototype, "handleLeaveCar", null);
exports.BiddingGateway = BiddingGateway = __decorate([
    (0, websockets_1.WebSocketGateway)({
        cors: {
            origin: '*',
        },
    })
], BiddingGateway);
//# sourceMappingURL=bidding.gateway.js.map