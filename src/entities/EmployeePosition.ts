import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Employee } from './Employee';

@Entity({ name: 'EMPLOYEE_POSITION' })
export class EmployeePosition {
    @PrimaryGeneratedColumn({ name: 'EMP_POSITION_ID' })
    EmpPositionId: number;

    @Column({ name: 'EMP_POSITION_CODE', type: 'varchar', length: 50, unique: true })
    EmpPositionCode: string;

    @Column({ name: 'EMP_POSITION_NAME', type: 'varchar', length: 100 })
    EmpPositionName: string;

    @Column({ name: 'EMP_POSITION_DESC', type: 'text' })
    EmpPositionDesc: string;

    @Column({ name: 'IS_ACTIVE', type: 'boolean', default: true })
    IsActive: boolean;

    @OneToMany(() => Employee, (employee: Employee) => employee.EmpPosition)
    Employees: Employee[];

    @Column({ name: 'USR_CRT', type: 'varchar', length: 100, nullable: true })
    UsrCrt: string | null;

    @Column({ name: 'USR_UPD', type: 'varchar', length: 100, nullable: true })
    UsrUpd: string | null;

    @CreateDateColumn({ name: 'DTM_CRT' })
    DtmCrt: Date;

    @UpdateDateColumn({ name: 'DTM_UPD' })
    DtmUpd: Date;
}