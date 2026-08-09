import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type BidDocument = Bid & Document;

@Schema({ timestamps: true })
export class Bid {
  @Prop({ type: Types.ObjectId, ref: 'Car', required: true, index: true })
  carId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  bidderId: Types.ObjectId;

  @Prop({ type: String, required: true })
  bidderName: string;

  @Prop({ type: Number, required: true })
  amount: number;
}

export const BidSchema = SchemaFactory.createForClass(Bid);