import { IsOptional, IsString, IsNumber, Min, MaxLength, Matches } from 'class-validator';

import { Type } from 'class-transformer';

export class OfferFilterDTO {

    @IsOptional()
    @IsString()
    @Matches(/\S/)
    @MaxLength(255)
    search?: string;

    @IsOptional()
    @IsString()
    @Matches(/\S/)
    @MaxLength(255)
    location?: string;

    @IsOptional()
    @Type(() => Number)
    @IsNumber({ maxDecimalPlaces: 2 })
    @Min(0)
    minPrice?: number;

    @IsOptional()
    @Type(() => Number)
    @IsNumber({ maxDecimalPlaces: 2 })
    @Min(0)
    maxPrice?: number;

    @IsOptional()
    @IsString()
    @Matches(/\S/)
    @MaxLength(255)
    size?: string;

    @IsOptional()
    @Type(() => Number)
    @IsNumber({ maxDecimalPlaces: 2 })
    @Min(0.01)
    quantity?: number;
}