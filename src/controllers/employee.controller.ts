import { Body, Controller, Get, HttpCode, HttpStatus, Param, Patch, Post, Req, UploadedFile, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { Roles } from 'src/auth/roles.decorator';
import { RolesGuard } from 'src/auth/roles.guard';
import { CreateEmployeeModel } from 'src/models/employee/CreateEmployeeModel';
import { UpdateEmployeeModel } from 'src/models/employee/UpdateEmployeeModel';
import { EmployeeService } from 'src/services/employee.service';

@ApiTags('Employee')
@Controller({
    path: 'Employee',
    version: '1',
})
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
export class EmployeeController {
    constructor(private readonly empService: EmployeeService) { }

    @Post('CreateEmployee')
    @HttpCode(HttpStatus.CREATED)
    @ApiOperation({ summary: 'Create employee' })
    @Roles('ADMIN')
    @UseGuards(RolesGuard)
    async createEmployee(
        @Body() body: CreateEmployeeModel,
        @Req() req: any,
    ) {
        return await this.empService.addEmployee(body, req.user.email);
    }

    @Get('GetEmployeeByEmpNo/:empNo')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Get employee by EmpNo' })
    async getEmployeeByEmpNo(
        @Param('empNo') empNo: string,
    ) {
        return await this.empService.getEmployeeByEmpNo(empNo);
    }


    @Patch('UpdateEmployeeById/:empId')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Update employee by ID' })
    async updateEmployeeById(
        @Param('empId') empId: number,
        @Body() body: UpdateEmployeeModel,
        @Req() req: any,
    ) {
        return await this.empService.updateEmployeeById(empId, body, req.user.email);
    }


}
