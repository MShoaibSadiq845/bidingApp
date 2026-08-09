export declare class CreateCarDto {
    title: string;
    make: string;
    model: string;
    year: number;
    category: string;
    sellerType: string;
    sellerFirstName?: string;
    sellerLastName?: string;
    sellerEmail?: string;
    sellerPhone?: string;
    vin: string;
    engineSize?: string;
    paint?: string;
    hasGccSpecs?: string;
    accidentHistory?: string;
    serviceHistory?: string;
    isModified?: string;
    startingPrice: number;
    minIncrement?: number;
    photos?: string[];
    description: string;
    fuelType?: string;
    transmission?: string;
    mileage?: number;
    durationHours?: number;
}
