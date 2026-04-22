import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateEmployeeMigration51776526656227 implements MigrationInterface {
    name = 'CreateEmployeeMigration51776526656227'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "EMPLOYEE" ALTER COLUMN "PASSWORD" SET NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "EMPLOYEE" ALTER COLUMN "PASSWORD" DROP NOT NULL`);
    }

}
