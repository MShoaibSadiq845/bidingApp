"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CarsController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const cars_service_1 = require("./cars.service");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const cloudinary_service_1 = require("../cloudinary/cloudinary.service");
let CarsController = class CarsController {
    constructor(carsService, cloudinaryService) {
        this.carsService = carsService;
        this.cloudinaryService = cloudinaryService;
    }
    async create(body, file, req) {
        if (!file) {
            throw new common_1.BadRequestException('Car photo is required');
        }
        const uploadResult = await this.cloudinaryService.uploadFile(file).catch(() => {
            throw new common_1.BadRequestException('Failed to upload image');
        });
        const createCarDto = {
            ...body,
            year: body.year ? parseInt(body.year) : new Date().getFullYear(),
            startingPrice: body.startingPrice ? parseFloat(body.startingPrice) : 0,
            minIncrement: body.minIncrement ? parseFloat(body.minIncrement) : 100,
            mileage: body.mileage ? parseInt(body.mileage) : 0,
            durationHours: body.durationHours ? parseInt(body.durationHours) : 72,
            photos: [uploadResult.secure_url],
        };
        return this.carsService.create(createCarDto, req.user._id);
    }
    async findAll(search, make, model, year, category, minPrice, maxPrice, status) {
        return this.carsService.findAll({ search, make, model, year, category, minPrice, maxPrice, status });
    }
    async getFilterOptions() {
        return this.carsService.getFilterOptions();
    }
    async getCategories() {
        return this.carsService.getCategories();
    }
    async getMyCars(req) {
        return this.carsService.findBySeller(req.user._id);
    }
    async findOne(id) {
        return this.carsService.findOne(id);
    }
};
exports.CarsController = CarsController;
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Post)(),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('photo')),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.UploadedFile)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('search')),
    __param(1, (0, common_1.Query)('make')),
    __param(2, (0, common_1.Query)('model')),
    __param(3, (0, common_1.Query)('year')),
    __param(4, (0, common_1.Query)('category')),
    __param(5, (0, common_1.Query)('minPrice')),
    __param(6, (0, common_1.Query)('maxPrice')),
    __param(7, (0, common_1.Query)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, Number, String, Number, Number, String]),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('filters'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "getFilterOptions", null);
__decorate([
    (0, common_1.Get)('categories'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "getCategories", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Get)('my-cars'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "getMyCars", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "findOne", null);
exports.CarsController = CarsController = __decorate([
    (0, common_1.Controller)('cars'),
    __metadata("design:paramtypes", [cars_service_1.CarsService,
        cloudinary_service_1.CloudinaryService])
], CarsController);
//# sourceMappingURL=cars.controller.js.map