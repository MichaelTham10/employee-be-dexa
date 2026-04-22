import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString,  } from "class-validator";

export class CreateEmployeePositionModel {

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  code: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  desc: string;
}