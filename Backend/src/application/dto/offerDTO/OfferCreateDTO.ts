import { IsDateString, IsNotEmpty, IsNumber, IsPositive, IsString, Max, MaxLength, Min } from 'class-validator';

export class OfferCreateDTO {
    @IsNotEmpty()
    @IsString()
    @MaxLength(255)
    title!: string;

    @IsNotEmpty()
    @IsString()
    @MaxLength(1000)
    description!: string;

    @IsNotEmpty()
    @IsString()
    @MaxLength(255)
    type!: string;

    @IsNotEmpty()
    @IsString()
    @MaxLength(255)
    size!: string;

    @IsNotEmpty()
    @IsNumber({ maxDecimalPlaces: 2 })
    @Min(0.01)
    @Max(99999999.99)
    price!: number;

    @IsNotEmpty()
    @IsNumber({ maxDecimalPlaces: 2 })
    @Min(0.01)
    @Max(99999999.99)
    weight!: number;

    @IsNotEmpty()
    @IsNumber({ maxDecimalPlaces: 2 })
    @Min(0.01)
    @Max(99999999.99)
    maximumQuantity!: number;

    @IsNumber({ maxDecimalPlaces: 2 })
    @Min(0.01)
    @Max(99999999.99)
    minimumQuantity!: number;

    @IsNotEmpty()
    @IsString()
    @MaxLength(255)
    location!: string;

    @IsNotEmpty()
    @IsDateString()
    startDate!: string;

    @IsNotEmpty()
    @IsDateString()
    endDate!: string;
}
