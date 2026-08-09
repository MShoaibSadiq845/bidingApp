import { Document, Types } from 'mongoose';
export type CarDocument = Car & Document;
export declare class Car {
    title: string;
    make: string;
    model: string;
    year: number;
    category: string;
    sellerType: string;
    sellerFirstName: string;
    sellerLastName: string;
    sellerEmail: string;
    sellerPhone: string;
    vin: string;
    engineSize: string;
    paint: string;
    hasGccSpecs: string;
    accidentHistory: string;
    serviceHistory: string;
    isModified: string;
    startingPrice: number;
    currentBid: number;
    minIncrement: number;
    photos: string[];
    description: string;
    fuelType: string;
    transmission: string;
    mileage: number;
    sellerId: Types.ObjectId;
    winnerId: Types.ObjectId;
    status: string;
    lotNumber: string;
    winDate: Date;
    endDate: Date;
    shippingStatus: string;
}
export declare const CarSchema: import("mongoose").Schema<Car, import("mongoose").Model<Car, any, any, any, Document<unknown, any, Car, any, {}> & Car & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Car, Document<unknown, {}, import("mongoose").FlatRecord<Car>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<Car> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
