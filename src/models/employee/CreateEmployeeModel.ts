import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsNumber, IsPhoneNumber, IsString, } from "class-validator";

export class CreateEmployeeModel {

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    empNo: string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    empName: string;

    @ApiProperty()
    @IsString()
    @IsEmail()
    @IsNotEmpty()
    email: string;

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
    empPositionCode: string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    photo: string;

    @ApiProperty()
    @IsNumber()
    @IsNotEmpty()
    photoSize: number;
}