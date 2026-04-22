import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { compare, hash } from 'bcrypt';
import { Employee } from 'src/entities/Employee';
import { EmployeePosition } from 'src/entities/EmployeePosition';

@Injectable()
export class AuthService {

    constructor(
        @InjectRepository(Employee)
        private readonly employeeRepo: Repository<Employee>,
        @InjectRepository(EmployeePosition)
        private readonly employeePositionRepo: Repository<EmployeePosition>,
        private readonly jwtService: JwtService,
    ) {}

    async login(email: string, password: string) {
        const employee = await this.employeeRepo.findOne({
            where: { Email: email },
            relations: ['EmpPosition'],
        });

        if (!employee) {
            throw new UnauthorizedException('Email atau password salah');
        }
        const employeePosition = await this.employeePositionRepo.findOne({
            where: { EmpPositionId: employee.EmpPosition.EmpPositionId },
        });

        const isPasswordValid = await compare(password, employee.Password);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Email atau password salah');
        }

        const payload = {
            empNo: employee.EmpNo,
            email: employee.Email,
            role: employeePosition?.EmpPositionCode,
        };

        return {
            accessToken: this.jwtService.sign(payload),
        };
    }

    async hashPassword(password: string): Promise<string> {
        return await hash(password, 10);
    }
}

