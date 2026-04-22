import { Body, Controller, Get, HttpCode, HttpStatus, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { Roles } from 'src/auth/roles.decorator';
import { RolesGuard } from 'src/auth/roles.guard';
import { CreateEmployeePositionModel } from 'src/models/employee_position/CreateEmployeePositionModel';
import { UpdateEmployeePositionModel } from 'src/models/employee_position/UpdateEmployeePositionModel';
import { PaginationRequestModel } from 'src/models/general/PaginationRequestModel';
import { EmployeePositionService } from 'src/services/employeeposition.service';


@ApiTags('Employee Position')
@Controller({
    path: 'EmployeePosition',
    version: '1',
})
@ApiBearerAuth()
@Roles('ADMIN')
@UseGuards(JwtAuthGuard, RolesGuard)
export class EmployeePositionController {
    constructor(private readonly empPositionService: EmployeePositionService) { }

    @Get('GetEmployeePositions')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Get employee positions' })
    async getEmployeePositions(@Query() query: PaginationRequestModel) {
        return await this.empPositionService.getEmployeePositions(query);
    }

    @Get('GetEmployeePositionById/:empPositionId')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Get employee position by ID' })
    async getEmployeePositionById(@Param('empPositionId') empPositionId: number) {
        return await this.empPositionService.getEmployeePositionById(empPositionId);
    }

    @Post('CreateEmployeePosition')
    @HttpCode(HttpStatus.CREATED)
    @ApiOperation({ summary: 'Create employee position' })
    async create(@Body() body: CreateEmployeePositionModel, @Req() req: any,) {
        return await this.empPositionService.addEmpPosition(body, req.user.email);
    }

    @Patch('UpdateEmployeePosition/:empPositionId')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Update employee position' })
    async updateEmployeePositionById(@Param('empPositionId') empPositionId: number, @Body() body: UpdateEmployeePositionModel, @Req() req: any) {
        return await this.empPositionService.updateEmployeePosition(empPositionId, body, req.user.email);
    }

    @Patch('DeletePosition/:empPositionId')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Delete employee position' })
    async deleteEmployeePositionById(@Param('empPositionId') empPositionId: number, @Req() req: any) {
        return await this.empPositionService.deleteEmployeePosition(empPositionId, req.user.email);
    }
}

