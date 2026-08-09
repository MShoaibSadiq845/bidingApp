import { Controller, Get, Patch, Post, Param, Body, UseGuards, Request, UseInterceptors, UploadedFile, BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { UsersService } from './users.service';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  async getProfile(@Request() req: any) {
    return this.usersService.findById(req.user._id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('profile')
  async updateProfile(@Request() req: any, @Body() body: { name?: string; phone?: string; address?: string; avatar?: string }) {
    return this.usersService.updateProfile(req.user._id, body);
  }

  @UseGuards(JwtAuthGuard)
  @Post('avatar')
  @UseInterceptors(FileInterceptor('file', { storage: memoryStorage() }))
  async uploadAvatar(@UploadedFile() file: Express.Multer.File, @Request() req: any) {
    if (!file) throw new BadRequestException('No file uploaded');
    const result = await this.cloudinaryService.uploadFile(file) as any;
    const updated = await this.usersService.updateProfile(req.user._id, { avatar: result.secure_url });
    return updated;
  }

  @UseGuards(JwtAuthGuard)
  @Post('wishlist/:carId')
  async toggleWishlist(@Request() req: any, @Param('carId') carId: string) {
    return this.usersService.toggleWishlist(req.user._id, carId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('wishlist')
  async getWishlist(@Request() req: any) {
    return this.usersService.getWishlist(req.user._id);
  }
}
