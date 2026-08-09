import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async findById(id: string): Promise<UserDocument> {
    const user = await this.userModel.findById(id).select('-password');
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async updateProfile(userId: string, data: { name?: string; phone?: string; address?: string; avatar?: string }) {
    const user = await this.userModel.findByIdAndUpdate(userId, { $set: data }, { new: true }).select('-password');
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async toggleWishlist(userId: string, carId: string) {
    const user = await this.userModel.findById(userId);
    if (!user) throw new NotFoundException('User not found');

    const carObjectId = new Types.ObjectId(carId);
    const index = user.wishlist.findIndex(id => id.toString() === carId);

    if (index > -1) {
      user.wishlist.splice(index, 1);
    } else {
      user.wishlist.push(carObjectId);
    }

    await user.save();
    return this.userModel.findById(userId).populate('wishlist').select('-password');
  }

  async getWishlist(userId: string) {
    const user = await this.userModel.findById(userId).populate('wishlist').select('-password');
    if (!user) throw new NotFoundException('User not found');
    return user.wishlist;
  }
}
