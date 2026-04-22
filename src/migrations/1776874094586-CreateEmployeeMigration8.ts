import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateEmployeeMigration81776874094586 implements MigrationInterface {
    name = 'CreateEmployeeMigration81776874094586'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "EMPLOYEE_PHOTO" RENAME COLUMN "BASE64" TO "PHOTO_URL"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "EMPLOYEE_PHOTO" RENAME COLUMN "PHOTO_URL" TO "BASE64"`);
    }

}
