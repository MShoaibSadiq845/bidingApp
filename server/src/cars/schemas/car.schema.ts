import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type CarDocument = Car & Document;

@Schema({ timestamps: true })
export class Car {
  @Prop({ type: String, required: true })
  title: string;

  @Prop({ type: String, required: true, index: true })
  make: string;

  @Prop({ type: String, required: true, index: true })
  model: string;

  @Prop({ type: Number, required: true })
  year: number;

  @Prop({ type: String, required: true, index: true })
  category: string; // sedan, sports, hatchback, suv, convertible, truck, coupe

  @Prop({ type: String, required: true })
  sellerType: string;

  @Prop({ type: String })
  sellerFirstName: string;

  @Prop({ type: String })
  sellerLastName: string;

  @Prop({ type: String })
  sellerEmail: string;

  @Prop({ type: String })
  sellerPhone: string;

  @Prop({ type: String, required: true })
  vin: string;

  @Prop({ type: String })
  engineSize: string;

  @Prop({ type: String })
  paint: string;

  @Prop({ type: String })
  hasGccSpecs: string;

  @Prop({ type: String })
  accidentHistory: string;

  @Prop({ type: String })
  serviceHistory: string;

  @Prop({ type: String })
  isModified: string;

  @Prop({ type: Number, required: true })
  startingPrice: number;

  @Prop({ type: Number, required: true })
  currentBid: number;

  @Prop({ type: Number, default: 100 })
  minIncrement: number;

  @Prop({ type: [String], default: [] })
  photos: string[];

  @Prop({ type: String, required: true })
  description: string;

  @Prop({ type: String, default: 'Gasoline' })
  fuelType: string;

  @Prop({ type: String, default: 'Automatic' })
  transmission: string;

  @Prop({ type: Number, default: 0 })
  mileage: number;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  sellerId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', default: null })
  winnerId: Types.ObjectId;

  @Prop({ type: String, default: 'active', enum: ['active', 'ended', 'paid', 'completed'] })
  status: string;

  @Prop({ type: String, default: '' })
  lotNumber: string;

  @Prop({ type: Date, default: null })
  winDate: Date;

  @Prop({ type: Date, required: true })
  endDate: Date;

  @Prop({ type: String, default: 'ready_for_shipping', enum: ['ready_for_shipping', 'in_transit', 'delivered'] })
  shippingStatus: string;
}

export const CarSchema = SchemaFactory.createForClass(Car);