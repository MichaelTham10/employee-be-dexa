import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateEmployeeMigration31776524188246 implements MigrationInterface {
    name = 'CreateEmployeeMigration31776524188246'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "EMPLOYEE_POSITION" ADD "IS_ACTIVE" boolean NOT NULL DEFAULT true`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "EMPLOYEE_POSITION" DROP COLUMN "IS_ACTIVE"`);
    }

}
