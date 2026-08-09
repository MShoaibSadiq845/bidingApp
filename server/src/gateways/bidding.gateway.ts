import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayInit,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class BiddingGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private logger: Logger = new Logger('BiddingGateway');

  afterInit(server: Server) {
    this.logger.log('Socket.IO BiddingGateway initialized');
  }

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('joinCar')
  handleJoinCar(@MessageBody() data: { carId: string }, @ConnectedSocket() client: Socket) {
    if (data && data.carId) {
      client.join(`car_${data.carId}`);
      this.logger.log(`Client ${client.id} joined room car_${data.carId}`);
    }
  }

  @SubscribeMessage('leaveCar')
  handleLeaveCar(@MessageBody() data: { carId: string }, @ConnectedSocket() client: Socket) {
    if (data && data.carId) {
      client.leave(`car_${data.carId}`);
      this.logger.log(`Client ${client.id} left room car_${data.carId}`);
    }
  }

  // Broadcast new bid to room & global notification
  notifyNewBid(carId: string, bidData: any) {
    this.server.to(`car_${carId}`).emit('bid_updated', bidData);
    this.server.emit('notification', {
      type: 'new_bid',
      message: `🔔 New Bid placed: $${bidData.amount} on ${bidData.carTitle || 'an auction'}!`,
      data: bidData,
    });
  }

  // Broadcast bid start notification
  notifyBidStart(carData: any) {
    this.server.emit('notification', {
      type: 'bid_start',
      message: `🔔 New Auction Started: ${carData.title} at $${carData.startingPrice}!`,
      data: carData,
    });
  }

  // Broadcast bid winner notification
  notifyBidWinner(carId: string, winnerData: any) {
    this.server.to(`car_${carId}`).emit('bid_winner', winnerData);
    this.server.emit('notification', {
      type: 'bid_winner',
      message: `🏆 Auction Won! ${winnerData.winnerName} won ${winnerData.carTitle} for $${winnerData.amount}!`,
      data: winnerData,
    });
  }

  // Broadcast bid ended notification
  notifyBidEnded(carId: string, carData: any) {
    this.server.to(`car_${carId}`).emit('bid_ended', carData);
    this.server.emit('notification', {
      type: 'bid_ended',
      message: `🔔 Auction Closed: ${carData.title} has ended.`,
      data: carData,
    });
  }

  // Broadcast shipping update for payment page
  notifyShippingUpdate(carId: string, shippingData: any) {
    this.server.to(`car_${carId}`).emit('shipping_update', shippingData);
  }
}
