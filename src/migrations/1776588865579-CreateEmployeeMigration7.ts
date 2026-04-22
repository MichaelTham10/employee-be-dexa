import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateEmployeeMigration71776588865579 implements MigrationInterface {
    name = 'CreateEmployeeMigration71776588865579'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "EMPLOYEE" DROP COLUMN "LAST_CHECK_IN"`);
        await queryRunner.query(`ALTER TABLE "EMPLOYEE" ADD "LAST_CHECK_IN" TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "EMPLOYEE" DROP COLUMN "LAST_CHECK_OUT"`);
        await queryRunner.query(`ALTER TABLE "EMPLOYEE" ADD "LAST_CHECK_OUT" TIMESTAMP`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "EMPLOYEE" DROP COLUMN "LAST_CHECK_OUT"`);
        await queryRunner.query(`ALTER TABLE "EMPLOYEE" ADD "LAST_CHECK_OUT" date`);
        await queryRunner.query(`ALTER TABLE "EMPLOYEE" DROP COLUMN "LAST_CHECK_IN"`);
        await queryRunner.query(`ALTER TABLE "EMPLOYEE" ADD "LAST_CHECK_IN" date`);
    }

}
