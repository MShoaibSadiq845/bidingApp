"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const mongoose_1 = require("@nestjs/mongoose");
const car_schema_1 = require("./cars/schemas/car.schema");
const user_schema_1 = require("./users/schemas/user.schema");
const bcrypt = __importStar(require("bcryptjs"));
async function seed() {
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule);
    const carModel = app.get((0, mongoose_1.getModelToken)(car_schema_1.Car.name));
    const userModel = app.get((0, mongoose_1.getModelToken)(user_schema_1.User.name));
    const existingCars = await carModel.countDocuments();
    if (existingCars > 0) {
        console.log(`Database already has ${existingCars} cars. Skipping seed.`);
        await app.close();
        return;
    }
    console.log('Seeding initial users and cars...');
    let seller = await userModel.findOne({ email: 'seller@example.com' });
    if (!seller) {
        const hashedPassword = await bcrypt.hash('password123', 10);
        seller = await userModel.create({
            name: 'Auto Dealer Pro',
            email: 'seller@example.com',
            password: hashedPassword,
            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
            phone: '+1 555-0192',
            address: '100 Motor Way, Detroit, MI',
        });
    }
    const sampleCars = [
        {
            title: '2023 Porsche 911 GT3 RS',
            make: 'Porsche',
            model: '911 GT3',
            year: 2023,
            category: 'sports',
            startingPrice: 220000,
            currentBid: 245000,
            minIncrement: 1000,
            photos: [
                'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200',
                'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200',
            ],
            description: 'Aerodynamic track monster with naturally aspirated 4.0L flat-6 engine producing 518 hp.',
            fuelType: 'Gasoline',
            transmission: 'PDK Automatic',
            mileage: 1200,
            sellerId: seller._id,
            lotNumber: 'LOT-91188',
            endDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
            status: 'active',
        },
        {
            title: '2022 BMW M4 Competition',
            make: 'BMW',
            model: 'M4',
            year: 2022,
            category: 'coupe',
            startingPrice: 75000,
            currentBid: 82500,
            minIncrement: 500,
            photos: [
                'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=1200',
                'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1200',
            ],
            description: 'Isle of Man Green metallic finish with Kyalami Orange leather interior. 503 hp Twin-Turbo I6.',
            fuelType: 'Gasoline',
            transmission: '8-Speed Steptronic',
            mileage: 8500,
            sellerId: seller._id,
            lotNumber: 'LOT-44820',
            endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
            status: 'active',
        },
        {
            title: '2024 Mercedes-AMG G63',
            make: 'Mercedes-Benz',
            model: 'G63 AMG',
            year: 2024,
            category: 'suv',
            startingPrice: 180000,
            currentBid: 195000,
            minIncrement: 1000,
            photos: [
                'https://images.unsplash.com/photo-1520050206274-a1ae44613e6d?auto=format&fit=crop&q=80&w=1200',
                'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1200',
            ],
            description: 'Handcrafted AMG 4.0L V8 biturbo with 577 hp. Obsidian Black Metallic with Nappa Leather.',
            fuelType: 'Gasoline',
            transmission: 'AMG SPEEDSHIFT 9G',
            mileage: 340,
            sellerId: seller._id,
            lotNumber: 'LOT-63001',
            endDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
            status: 'active',
        },
        {
            title: '2023 Audi RS7 Sportback',
            make: 'Audi',
            model: 'RS7',
            year: 2023,
            category: 'sedan',
            startingPrice: 110000,
            currentBid: 118000,
            minIncrement: 500,
            photos: [
                'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=1200',
                'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=1200',
            ],
            description: 'Nardo Gray RS7 Sportback featuring Quattro AWD and twin-turbo V8 producing 591 hp.',
            fuelType: 'Gasoline',
            transmission: '8-Speed Tiptronic',
            mileage: 4200,
            sellerId: seller._id,
            lotNumber: 'LOT-70711',
            endDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
            status: 'active',
        },
        {
            title: '2021 Volkswagen Golf R Mk8',
            make: 'Volkswagen',
            model: 'Golf R',
            year: 2021,
            category: 'hatchback',
            startingPrice: 38000,
            currentBid: 42000,
            minIncrement: 250,
            photos: [
                'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=1200',
                'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&q=80&w=1200',
            ],
            description: 'Lapiz Blue Metallic hot hatch with torque-vectoring 4MOTION AWD and 315 hp 2.0T engine.',
            fuelType: 'Gasoline',
            transmission: '7-Speed DSG',
            mileage: 14500,
            sellerId: seller._id,
            lotNumber: 'LOT-80844',
            endDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000),
            status: 'active',
        },
        {
            title: '2022 Chevrolet Corvette Z06 Convertible',
            make: 'Chevrolet',
            model: 'Corvette Z06',
            year: 2022,
            category: 'convertible',
            startingPrice: 125000,
            currentBid: 139000,
            minIncrement: 1000,
            photos: [
                'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=1200',
                'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1200',
            ],
            description: 'Flat-plane crank 5.5L LT6 V8 revving to 8600 RPM. Torch Red with natural tan leather.',
            fuelType: 'Gasoline',
            transmission: '8-Speed Dual-Clutch',
            mileage: 2100,
            sellerId: seller._id,
            lotNumber: 'LOT-06007',
            endDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
            status: 'active',
        },
    ];
    await carModel.insertMany(sampleCars);
    console.log('Seed completed successfully!');
    await app.close();
}
seed();
//# sourceMappingURL=seed.js.map