import { OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
export declare class BiddingGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
    server: Server;
    private logger;
    afterInit(server: Server): void;
    handleConnection(client: Socket): void;
    handleDisconnect(client: Socket): void;
    handleJoinCar(data: {
        carId: string;
    }, client: Socket): void;
    handleLeaveCar(data: {
        carId: string;
    }, client: Socket): void;
    notifyNewBid(carId: string, bidData: any): void;
    notifyBidStart(carData: any): void;
    notifyBidWinner(carId: string, winnerData: any): void;
    notifyBidEnded(carId: string, carData: any): void;
    notifyShippingUpdate(carId: string, shippingData: any): void;
}
