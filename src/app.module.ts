import { AuthModule } from './auth/auth.module';
import { LoggingPublisherService } from './logging/loggingpublisher.service';
import { EmployeePositionModule } from './modules/employeeposition.module';
import { EmployeeModule } from './modules/employee.module';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { Employee } from './entities/Employee';
import { EmployeePosition } from './entities/EmployeePosition';
import { EmployeePhoto } from './entities/EmployeePhoto';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    AuthModule,
    EmployeePositionModule,
    EmployeeModule,
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRoot({
      type: 'postgres', // can use process.env too if has multiple db type
      host: process.env.DB_HOST,
      port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5433,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [Employee, EmployeePosition, EmployeePhoto],
      autoLoadEntities: true,
      synchronize: false,
    }),
    ClientsModule.register([
      {
        name: 'LOG_QUEUE',
        transport: Transport.RMQ,
        options: {
          urls: ['amqp://localhost:5672'],
          queue: 'system_logs',
          queueOptions: {
            durable: true,
          },
        },
      },
    ]),
  ],
  controllers: [AppController],
  providers: [LoggingPublisherService, AppService],
})
export class AppModule { }
