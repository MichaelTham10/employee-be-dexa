import { config } from 'dotenv';
config();

import { DataSource } from 'typeorm';
import { Employee } from './entities/Employee';
import { EmployeePosition } from './entities/EmployeePosition';
import { EmployeePhoto } from './entities/EmployeePhoto';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5433,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [Employee, EmployeePosition, EmployeePhoto],
  migrations: ['src/migrations/*.ts'],
  synchronize: false,
});