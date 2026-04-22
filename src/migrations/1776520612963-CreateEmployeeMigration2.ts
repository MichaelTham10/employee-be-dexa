import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateEmployeeMigration21776520612963 implements MigrationInterface {
    name = 'CreateEmployeeMigration21776520612963'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "EMPLOYEE_PHOTO" ADD "IS_USE" boolean`);
        await queryRunner.query(`ALTER TABLE "EMPLOYEE" ADD "IS_ACTIVE" boolean NOT NULL DEFAULT true`);
        await queryRunner.query(`ALTER TABLE "EMPLOYEE" ADD "LAST_CHECK_IN" date`);
        await queryRunner.query(`ALTER TABLE "EMPLOYEE" ADD "LAST_CHECK_OUT" date`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "EMPLOYEE" DROP COLUMN "LAST_CHECK_OUT"`);
        await queryRunner.query(`ALTER TABLE "EMPLOYEE" DROP COLUMN "LAST_CHECK_IN"`);
        await queryRunner.query(`ALTER TABLE "EMPLOYEE" DROP COLUMN "IS_ACTIVE"`);
        await queryRunner.query(`ALTER TABLE "EMPLOYEE_PHOTO" DROP COLUMN "IS_USE"`);
    }

}
