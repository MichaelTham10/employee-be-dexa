import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EmployeePosition } from 'src/entities/EmployeePosition';
import { CreateEmployeePositionModel } from 'src/models/employee_position/CreateEmployeePositionModel';
import { UpdateEmployeePositionModel } from 'src/models/employee_position/UpdateEmployeePositionModel';
import { PaginationRequestModel } from 'src/models/general/PaginationRequestModel';
import { PaginationResponseModel } from 'src/models/general/PaginationResponseModel';
import { Repository } from 'typeorm';

@Injectable()
export class EmployeePositionService {
    constructor(
        @InjectRepository(EmployeePosition)
       private readonly positionRepo: Repository<EmployeePosition>,
    ) {}

    async addEmpPosition(data: CreateEmployeePositionModel, userEmail: string): Promise<EmployeePosition> {
        const isExist = await this.positionRepo.findOne({
            where: { EmpPositionCode: data.code },
        });

        if (isExist) {
            throw new BadRequestException('Position already exists');
        }

        const position = this.positionRepo.create({
            IsActive: true,
            EmpPositionCode: data.code,
            EmpPositionDesc: data.desc,
            EmpPositionName: data.name,
            UsrCrt: userEmail,
            UsrUpd: userEmail,
        });
        return await this.positionRepo.save(position);
    }

    async getEmployeePositions(query: PaginationRequestModel): Promise<PaginationResponseModel<EmployeePosition>> {
        const page = parseInt(query.page || '1', 10);
        const limit = parseInt(query.limit || '10', 10);

        const skip = (page - 1) * limit;

        const [data, total] = await this.positionRepo.findAndCount({
            where: { IsActive: true },
            skip,
            take: limit,
            order: {
                DtmCrt: 'DESC',
            },
        });

        return {
            data,
            perPage: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    async getEmployeePositionById(empPositionId: number): Promise<EmployeePosition> {
        const data = await this.positionRepo.findOne({
            where: { EmpPositionId: empPositionId, IsActive: true },
        })

        if (!data) {
            throw new BadRequestException('Employee Position not found or not active');
        }

        return data;
    }

    async updateEmployeePosition(empPositionId: number, data: UpdateEmployeePositionModel, userEmail: string): Promise<EmployeePosition> {
        const position = await this.positionRepo.findOne({
            where: { EmpPositionId: empPositionId },
        });

        if (!position) {
            throw new BadRequestException('Employee Position not found');
        }

        position.EmpPositionName = data.name;
        position.EmpPositionDesc = data.desc;
        position.UsrUpd = userEmail;

        return await this.positionRepo.save(position);
    }

    async deleteEmployeePosition(empPositionId: number, userEmail: string): Promise<EmployeePosition> {
        const position = await this.positionRepo.findOne({
            where: { EmpPositionId: empPositionId },
        });


        if (!position) {
            throw new BadRequestException('Employee Position not found');
        }

        if (position.IsActive === false) {
            throw new BadRequestException('Employee Position already deleted');
        }

        position.IsActive = false;
        position.UsrUpd = userEmail;

        return await this.positionRepo.save(position);
    }
}
