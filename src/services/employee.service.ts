import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Employee } from 'src/entities/Employee';
import { CreateEmployeeModel } from 'src/models/employee/CreateEmployeeModel';
import { Repository } from 'typeorm';
import { hash } from 'bcrypt';
import { EmployeePosition } from 'src/entities/EmployeePosition';
import { Express } from 'express';
import { EmployeePhoto } from 'src/entities/EmployeePhoto';
import { DataSource } from 'typeorm';
import { UpdateEmployeeModel } from 'src/models/employee/UpdateEmployeeModel';
import { UpdateEmpQueueModel } from 'src/models/employee/UpdateEmpQueueModel';
import { ClientProxy } from '@nestjs/microservices';
import { NotifEmployeeModel } from 'src/models/employee/NotifEmployeeModel';


@Injectable()
export class EmployeeService {
    constructor(
        @InjectRepository(Employee)
        private readonly empRepo: Repository<Employee>,
        @InjectRepository(EmployeePosition)
        private readonly positionRepo: Repository<EmployeePosition>,
        @InjectRepository(EmployeePhoto)
        private readonly empPhotoRepo: Repository<EmployeePhoto>,
        private readonly dataSource: DataSource,
        @Inject('NOTIF_QUEUE') private employeeQueue: ClientProxy
    ) { }

    async addEmployee(data: CreateEmployeeModel, userEmail: string): Promise<Employee | null> {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        const pos = await this.positionRepo.findOne({
            where: { EmpPositionCode: data.empPositionCode },
        });

        if (!pos) {
            throw new Error('Position not found');
        }

        const emp = await this.empRepo.findOne({
            where: { EmpNo: data.empNo },
        });

        if (emp) {
            throw new Error('Employee already exists');
        }

        try {
            const emp = this.empRepo.create({
                IsActive: true,
                Email: data.email,
                EmpName: data.empName,
                EmpNo: data.empNo,
                PhoneNumber: data.phoneNumber,
                Password: await hash(data.password, 10),
                EmpPosition: pos,
                UsrCrt: userEmail,
                UsrUpd: userEmail,
            });

            const savedEmp = await queryRunner.manager.save(Employee, emp);

            const empPhoto = this.empPhotoRepo.create({
                Employee: savedEmp,
                PhotoUrl: data.photo,
                IsUse: true,
                PhotoSize: data.photoSize,
                UsrCrt: userEmail,
                UsrUpd: userEmail,
            });

            await queryRunner.manager.save(EmployeePhoto, empPhoto);
            await queryRunner.commitTransaction();
        } catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }

        return await this.empRepo.findOne({
            where: {
                EmpNo: data.empNo, EmpPhotos: {
                    IsUse: true,
                },
            },
            relations: {
                EmpPhotos: true,
            },
        });
    }

    async getEmployeeByEmpNo(empNo: string): Promise<Employee> {
        const data = await this.empRepo.findOne({
            where: {
                EmpNo: empNo, EmpPhotos: {
                    IsUse: true,
                },
            },
            relations: {
                EmpPosition: true,
                EmpPhotos: true,
            },
        })

        if (!data) {
            throw new BadRequestException('Employee not found');
        }

        return data;
    }

    async updateEmployeeById(empId: number, data: UpdateEmployeeModel, userEmail: string): Promise<Employee> {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        const emp = await this.empRepo.findOne({
            where: {
                EmpId: empId, EmpPhotos: {
                    IsUse: true,
                },
            },
            relations: {
                EmpPosition: true,
                EmpPhotos: true,
            },
        });

        if (!emp) {
            throw new BadRequestException('Employee not found');
        }
        try {
            await queryRunner.manager.update(Employee,
                { EmpId: empId },
                {
                    PhoneNumber: data.phoneNumber,
                    Password: await hash(data.password, 10),
                    UsrUpd: userEmail,
                }
            );

            await queryRunner.manager.update(EmployeePhoto,
                { Employee: { EmpId: empId }, IsUse: true },
                { IsUse: false }
            );

            const empPhoto = this.empPhotoRepo.create({
                Employee: emp,
                PhotoUrl: data.photo,
                IsUse: true,
                PhotoSize: data.photoSize,
                UsrCrt: userEmail,
                UsrUpd: userEmail,
            });
            await queryRunner.manager.save(EmployeePhoto, empPhoto);

            await queryRunner.commitTransaction();
        } catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }

        const queueData: NotifEmployeeModel = {
            empNo: emp.EmpNo,
            empName: emp.EmpName,
            message: `Success changing profile for ${emp.EmpName}`,
            dtmUpd: new Date(),
        }

        this.employeeQueue.emit('employee_updated', queueData);

        return emp;
    }

    async updateLastCheckIn(data: UpdateEmpQueueModel): Promise<Employee> {
        const emp = await this.empRepo.findOne({
            where: { EmpNo: data.empNo },
        });

        if (!emp) {
            throw new BadRequestException('Employee not found');
        }

        //Update the last check-in timestamp (assuming you have a field for this)
        emp.LastCheckIn = data.date;
        emp.UsrUpd = data.userEmail;
        return await this.empRepo.save(emp);
    }

    async updateLastCheckOut(data: UpdateEmpQueueModel): Promise<Employee> {
        const emp = await this.empRepo.findOne({
            where: { EmpNo: data.empNo },
        });

        if (!emp) {
            throw new BadRequestException('Employee not found');
        }

        //Update the last check-out timestamp (assuming you have a field for this)
        emp.LastCheckOut = data.date;
        emp.UsrUpd = data.userEmail;
        return await this.empRepo.save(emp);
    }
    
}
