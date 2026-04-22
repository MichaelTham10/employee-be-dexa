import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RolesGuard } from 'src/auth/roles.guard';
import { EmployeeController } from 'src/controllers/employee.controller';
import { EmployeeQueueController } from 'src/controllers/employeequeue.controller';
import { Employee } from 'src/entities/Employee';
import { EmployeePhoto } from 'src/entities/EmployeePhoto';
import { EmployeePosition } from 'src/entities/EmployeePosition';
import { EmployeeService } from 'src/services/employee.service';
import { EmployeeWebsocketService } from 'src/services/employeewebsocket.service';

@Module({
    imports: [
        TypeOrmModule.forFeature([Employee, EmployeePosition, EmployeePhoto]),
        ClientsModule.register([
            {
                name: 'NOTIF_QUEUE',
                transport: Transport.RMQ,
                options: {
                    urls: ['amqp://localhost:5672'],
                    queue: 'notif_upd_queue',
                    queueOptions: {
                        durable: true,
                    },
                },
            },
        ]),
    ],
    controllers: [EmployeeController, EmployeeQueueController],
    providers: [EmployeeService, EmployeeWebsocketService],
})
export class EmployeeModule { }
