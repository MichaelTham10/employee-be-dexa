import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RolesGuard } from 'src/auth/roles.guard';
import { EmployeePositionController } from 'src/controllers/employeeposition.controller';
import { EmployeePosition } from 'src/entities/EmployeePosition';
import { EmployeePositionService } from 'src/services/employeeposition.service';

@Module({
    imports: [
        TypeOrmModule.forFeature([EmployeePosition]),
    ],
    controllers: [EmployeePositionController],
    providers: [EmployeePositionService],
})
export class EmployeePositionModule {}
