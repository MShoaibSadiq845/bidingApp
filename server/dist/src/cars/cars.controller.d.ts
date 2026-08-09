import { CarsService } from './cars.service';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
export declare class CarsController {
    private readonly carsService;
    private readonly cloudinaryService;
    constructor(carsService: CarsService, cloudinaryService: CloudinaryService);
    create(body: any, file: Express.Multer.File, req: any): Promise<import("./schemas/car.schema").CarDocument>;
    findAll(search?: string, make?: string, model?: string, year?: number, category?: string, minPrice?: number, maxPrice?: number, status?: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/car.schema").CarDocument, {}, {}> & import("./schemas/car.schema").Car & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getFilterOptions(): Promise<{
        makes: string[];
        models: NonNullable<string & {
            <ModelType = import("mongoose").Model<unknown, {}, {}, {}, import("mongoose").Document<unknown, {}, unknown, {}, {}> & Required<{
                _id: unknown;
            }> & {
                __v: number;
            }, any>>(name: string): ModelType;
            <ModelType = import("mongoose").Model<any, {}, {}, {}, any, any>>(): ModelType;
        }>[];
        categories: string[];
        years: number[];
    }>;
    getCategories(): Promise<string[]>;
    getMyCars(req: any): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/car.schema").CarDocument, {}, {}> & import("./schemas/car.schema").Car & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    findOne(id: string): Promise<import("./schemas/car.schema").CarDocument>;
}
