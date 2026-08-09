import { Document, Types } from 'mongoose';
export type BidDocument = Bid & Document;
export declare class Bid {
    carId: Types.ObjectId;
    bidderId: Types.ObjectId;
    bidderName: string;
    amount: number;
}
export declare const BidSchema: import("mongoose").Schema<Bid, import("mongoose").Model<Bid, any, any, any, Document<unknown, any, Bid, any, {}> & Bid & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Bid, Document<unknown, {}, import("mongoose").FlatRecord<Bid>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<Bid> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
