import { IsNumber, IsString, MinLength } from "class-validator";

export class CreateFilmsDTO {
    @IsString()
    @MinLength(3)
    title!: string;

    @IsString()
    genre!: string;

    @IsString()
    @MinLength(5, { message: "masukkan deskripsi lebih dari 5 huruf" })
    description!: string;

    @IsNumber()
    rating!: number;

    @IsNumber()
    year!: number;

    @IsString()
    posterUrl !: string;
}