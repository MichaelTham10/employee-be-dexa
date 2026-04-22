import { Body, Controller, Post, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { EmpLoginModel } from './EmpLoginModel';


@ApiTags('Auth')
@Controller({
    path: 'Auth',
    version: '1',
})
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('Login')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Login employee' })
    async login(@Body() body: EmpLoginModel) {
        return await this.authService.login(body.email, body.password);
    }
}