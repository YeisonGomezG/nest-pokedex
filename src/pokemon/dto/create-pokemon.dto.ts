import { Transform } from "class-transformer";
import { IsString,IsNumber, IsPositive, MinLength, IsNotEmpty, Min, IsLowercase } from "class-validator";

export class CreatePokemonDto {
    @IsString()
    @MinLength(1)
    @IsNotEmpty()
    @Transform(({ value }) => value.toUpperCase())
     name: string;

    @IsNumber()
    @IsPositive()
    @Min(1)
     numero: number;
}
