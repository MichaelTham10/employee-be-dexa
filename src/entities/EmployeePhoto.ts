
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Employee } from './Employee';

@Entity({ name: 'EMPLOYEE_PHOTO' })
export class EmployeePhoto {
    @PrimaryGeneratedColumn({ name: 'EMP_PHOTO_ID' })
    EmpPhotoId: number;

    @ManyToOne(() => Employee, (employee) => employee.EmpPhotos, {
        onDelete: 'CASCADE',
    })
    @JoinColumn({ name: 'EMP_ID' })
    Employee: Employee;

    @Column({ name: 'PHOTO_URL', type: 'text', nullable: true })
    PhotoUrl: string | null;

    @Column({ name: 'PHOTO_SIZE', type: 'bigint', nullable: true })
    PhotoSize: number | null;

    @Column({ name: 'IS_USE', type: 'boolean', nullable: true })
    IsUse: boolean | null;

    @Column({ name: 'USR_CRT', type: 'varchar', length: 100, nullable: true })
    UsrCrt: string | null;

    @Column({ name: 'USR_UPD', type: 'varchar', length: 100, nullable: true })
    UsrUpd: string | null;

    @CreateDateColumn({ name: 'DTM_CRT' })
    DtmCrt: Date;

    @UpdateDateColumn({ name: 'DTM_UPD' })
    DtmUpd: Date;
}