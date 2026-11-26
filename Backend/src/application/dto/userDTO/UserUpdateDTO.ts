import {IsOptional, IsString, IsEmail, IsNotEmpty, Matches, MinLength, MaxLength, ValidateIf} from 'class-validator';

export class UserUpdateDTO {

    @ValidateIf((_object, value) => value !== undefined)
    @IsNotEmpty()
    @IsString()
    @Matches(/\S/)
    @MaxLength(255)
    name?: string;

    @ValidateIf((_object, value) => value !== undefined)
    @IsEmail()
    @MaxLength(320)
    email?: string;

    @ValidateIf((_object, value) => value !== undefined)
    @IsNotEmpty()
    @IsString()
    @MinLength(8)
    @MaxLength(72)
    password?: string;

    @IsOptional()
    @IsString()
    @MaxLength(2000)
    description?: string | null;

    @IsOptional()
    @IsString()
    @MaxLength(255)
    location?: string | null;

    @IsOptional()
    @IsString()
    @MaxLength(20)
    @Matches(/^\+?(?:55[\s-]?)?(?:\(\d{2}\)|\d{2})[\s-]?\d{4,5}-?\d{4}$/, { message: 'Informe um número de telefone válido com DDD'})
    phone?: string | null;

    @IsOptional()
    @IsString()
    @MaxLength(20)
    @Matches(/^\+?(?:55[\s-]?)?(?:\(\d{2}\)|\d{2})[\s-]?\d{4,5}-?\d{4}$/, { message: 'Informe um número de telefone válido com DDD'})
    whatsapp?: string | null;

    @IsOptional()
    @IsString()
    @MaxLength(255)
    businessHours?: string | null;
}