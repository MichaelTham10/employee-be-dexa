import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateEmployeeMigration61776531896024 implements MigrationInterface {
    name = 'CreateEmployeeMigration61776531896024'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "EMPLOYEE_PHOTO" DROP COLUMN "FILEPATH"`);
        await queryRunner.query(`ALTER TABLE "EMPLOYEE_PHOTO" ADD "BASE64" text`);
        await queryRunner.query(`ALTER TABLE "EMPLOYEE_PHOTO" ADD "PHOTO_SIZE" bigint`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "EMPLOYEE_PHOTO" DROP COLUMN "PHOTO_SIZE"`);
        await queryRunner.query(`ALTER TABLE "EMPLOYEE_PHOTO" DROP COLUMN "BASE64"`);
        await queryRunner.query(`ALTER TABLE "EMPLOYEE_PHOTO" ADD "FILEPATH" text NOT NULL`);
    }

}
