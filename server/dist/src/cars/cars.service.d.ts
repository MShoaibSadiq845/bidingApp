import { Model, Types } from 'mongoose';
import { Car, CarDocument } from './schemas/car.schema';
import { CreateCarDto } from './dto/create-car.dto';
import { BiddingGateway } from '../gateways/bidding.gateway';
export declare class CarsService {
    private carModel;
    private biddingGateway;
    constructor(carModel: Model<CarDocument>, biddingGateway: BiddingGateway);
    create(createCarDto: CreateCarDto, sellerId: string): Promise<CarDocument>;
    findAll(query: {
        search?: string;
        make?: string;
        model?: string;
        year?: number;
        category?: string;
        minPrice?: number;
        maxPrice?: number;
        status?: string;
    }): Promise<(import("mongoose").Document<unknown, {}, CarDocument, {}, {}> & Car & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    findOne(id: string): Promise<CarDocument>;
    findBySeller(sellerId: string): Promise<(import("mongoose").Document<unknown, {}, CarDocument, {}, {}> & Car & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getCategories(): Promise<string[]>;
    getFilterOptions(): Promise<{
        makes: string[];
        models: NonNullable<string & {
            <ModelType = Model<unknown, {}, {}, {}, import("mongoose").Document<unknown, {}, unknown, {}, {}> & Required<{
                _id: unknown;
            }> & {
                __v: number;
            }, any>>(name: string): ModelType;
            <ModelType = Model<any, {}, {}, {}, any, any>>(): ModelType;
        }>[];
        categories: string[];
        years: number[];
    }>;
}
