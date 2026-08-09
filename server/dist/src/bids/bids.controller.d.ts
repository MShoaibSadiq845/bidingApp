import { BidsService } from './bids.service';
import { CreateBidDto } from './dto/create-bid.dto';
export declare class BidsController {
    private readonly bidsService;
    constructor(bidsService: BidsService);
    placeBid(createBidDto: CreateBidDto, req: any): Promise<import("mongoose").Document<unknown, {}, import("./schemas/bid.schema").BidDocument, {}, {}> & import("./schemas/bid.schema").Bid & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    getBidsForCar(carId: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/bid.schema").BidDocument, {}, {}> & import("./schemas/bid.schema").Bid & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getUserBids(req: any): Promise<{
        car: import("mongoose").Document<unknown, {}, import("../cars/schemas/car.schema").CarDocument, {}, {}> & import("../cars/schemas/car.schema").Car & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        };
        myBidAmount: number;
        isHighestBidder: boolean;
    }[]>;
}
