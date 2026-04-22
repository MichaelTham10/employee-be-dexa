import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsPhoneNumber, IsString, } from "class-validator";

export class UpdateEmployeeModel {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @IsPhoneNumber('ID')
    phoneNumber: string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    password: string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    photo: string;

    @ApiProperty()
    @IsNumber()
    @IsNotEmpty()
    photoSize: number;
}