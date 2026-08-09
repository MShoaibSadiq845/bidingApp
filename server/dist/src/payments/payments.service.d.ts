import { Model, Types } from 'mongoose';
import { Payment, PaymentDocument } from './schemas/payment.schema';
import { CarDocument } from '../cars/schemas/car.schema';
import { UserDocument } from '../users/schemas/user.schema';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { BiddingGateway } from '../gateways/bidding.gateway';
export declare class PaymentsService {
    private paymentModel;
    private carModel;
    private userModel;
    private biddingGateway;
    constructor(paymentModel: Model<PaymentDocument>, carModel: Model<CarDocument>, userModel: Model<UserDocument>, biddingGateway: BiddingGateway);
    processPayment(createPaymentDto: CreatePaymentDto, buyerId: string): Promise<import("mongoose").Document<unknown, {}, PaymentDocument, {}, {}> & Payment & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }>;
    getPaymentByCar(carId: string): Promise<import("mongoose").Document<unknown, {}, PaymentDocument, {}, {}> & Payment & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }>;
}
