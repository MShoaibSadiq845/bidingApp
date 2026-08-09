import { Model, Types } from 'mongoose';
import { Bid, BidDocument } from './schemas/bid.schema';
import { Car, CarDocument } from '../cars/schemas/car.schema';
import { UserDocument } from '../users/schemas/user.schema';
import { CreateBidDto } from './dto/create-bid.dto';
import { BiddingGateway } from '../gateways/bidding.gateway';
export declare class BidsService {
    private bidModel;
    private carModel;
    private userModel;
    private biddingGateway;
    constructor(bidModel: Model<BidDocument>, carModel: Model<CarDocument>, userModel: Model<UserDocument>, biddingGateway: BiddingGateway);
    placeBid(createBidDto: CreateBidDto, bidderId: string): Promise<import("mongoose").Document<unknown, {}, BidDocument, {}, {}> & Bid & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }>;
    getBidsForCar(carId: string): Promise<(import("mongoose").Document<unknown, {}, BidDocument, {}, {}> & Bid & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getUserBids(userId: string): Promise<{
        car: import("mongoose").Document<unknown, {}, CarDocument, {}, {}> & Car & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        };
        myBidAmount: number;
        isHighestBidder: boolean;
    }[]>;
}
