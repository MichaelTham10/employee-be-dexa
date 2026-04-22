import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { EmployeePosition } from './EmployeePosition';
import { EmployeePhoto } from './EmployeePhoto';

@Entity({ name: 'EMPLOYEE' })
export class Employee {
    @PrimaryGeneratedColumn({ name: 'EMP_ID' })
    EmpId: number;

    @ManyToOne(() => EmployeePosition, (position: EmployeePosition) => position.Employees)
    @JoinColumn({ name: 'EMP_POSITION_ID' })
    EmpPosition: EmployeePosition;

    @Column({ name: 'EMP_NO', type: 'varchar', length: 50, unique: true })
    EmpNo: string;

    @Column({ name: 'EMP_NAME', type: 'varchar', length: 100 })
    EmpName: string;

    @Column({ name: 'EMAIL', type: 'varchar', length: 100, unique: true })
    Email: string;

    @Column({ name: 'PHONENUMBER', type: 'varchar', length: 20, unique: true })
    PhoneNumber: string;

    @Column({ name: 'USR_CRT', type: 'varchar', length: 100, nullable: true })
    UsrCrt: string | null;

    @Column({ name: 'USR_UPD', type: 'varchar', length: 100, nullable: true })
    UsrUpd: string | null;

    @CreateDateColumn({ name: 'DTM_CRT' })
    DtmCrt: Date;

    @UpdateDateColumn({ name: 'DTM_UPD' })
    DtmUpd: Date;

    @Column({ name: 'IS_ACTIVE', type: 'boolean', default: true })
    IsActive: boolean;

    @Column({ name: 'LAST_CHECK_IN', type: 'timestamp', nullable: true })
    LastCheckIn: Date | null;

    @Column({ name: 'LAST_CHECK_OUT', type: 'timestamp', nullable: true })
    LastCheckOut: Date | null;

    @Column({ name: 'PASSWORD', type: 'varchar', length: 255})
    Password: string;

    @OneToMany(() => EmployeePhoto, (photo) => photo.Employee)
    EmpPhotos: EmployeePhoto[];
}