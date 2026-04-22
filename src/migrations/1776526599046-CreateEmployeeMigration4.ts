import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateEmployeeMigration41776526599046 implements MigrationInterface {
    name = 'CreateEmployeeMigration41776526599046'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "EMPLOYEE" ADD "PASSWORD" character varying(255)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "EMPLOYEE" DROP COLUMN "PASSWORD"`);
    }

}
