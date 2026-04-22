import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateEmployeeMigration11776517320628 implements MigrationInterface {
    name = 'CreateEmployeeMigration11776517320628'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "EMPLOYEE_POSITION" ("EMP_POSITION_ID" SERIAL NOT NULL, "EMP_POSITION_CODE" character varying(50) NOT NULL, "EMP_POSITION_NAME" character varying(100) NOT NULL, "EMP_POSITION_DESC" text NOT NULL, "USR_CRT" character varying(100), "USR_UPD" character varying(100), "DTM_CRT" TIMESTAMP NOT NULL DEFAULT now(), "DTM_UPD" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_13b4c30943a23b4beb787a77a09" UNIQUE ("EMP_POSITION_CODE"), CONSTRAINT "PK_519f0d3a59e7867e0751fed612a" PRIMARY KEY ("EMP_POSITION_ID"))`);
        await queryRunner.query(`CREATE TABLE "EMPLOYEE_PHOTO" ("EMP_PHOTO_ID" SERIAL NOT NULL, "FILEPATH" text NOT NULL, "USR_CRT" character varying(100), "USR_UPD" character varying(100), "DTM_CRT" TIMESTAMP NOT NULL DEFAULT now(), "DTM_UPD" TIMESTAMP NOT NULL DEFAULT now(), "EMP_ID" integer, CONSTRAINT "PK_14dabc1f81627beb11918b3d2b5" PRIMARY KEY ("EMP_PHOTO_ID"))`);
        await queryRunner.query(`CREATE TABLE "EMPLOYEE" ("EMP_ID" SERIAL NOT NULL, "EMP_NO" character varying(50) NOT NULL, "EMP_NAME" character varying(100) NOT NULL, "EMAIL" character varying(100) NOT NULL, "PHONENUMBER" character varying(20) NOT NULL, "USR_CRT" character varying(100), "USR_UPD" character varying(100), "DTM_CRT" TIMESTAMP NOT NULL DEFAULT now(), "DTM_UPD" TIMESTAMP NOT NULL DEFAULT now(), "EMP_POSITION_ID" integer, CONSTRAINT "UQ_e90bd6a4f8febb16a000fcc16e9" UNIQUE ("EMP_NO"), CONSTRAINT "UQ_cf929a7f085bc4e9f553a3edfe4" UNIQUE ("EMAIL"), CONSTRAINT "UQ_d517cffc875c476a83d30135c6e" UNIQUE ("PHONENUMBER"), CONSTRAINT "PK_91478dd7e6c2edf6ef8445293a4" PRIMARY KEY ("EMP_ID"))`);
        await queryRunner.query(`ALTER TABLE "EMPLOYEE_PHOTO" ADD CONSTRAINT "FK_ddb5a7237a7a86409ce365462c8" FOREIGN KEY ("EMP_ID") REFERENCES "EMPLOYEE"("EMP_ID") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "EMPLOYEE" ADD CONSTRAINT "FK_3bd2287ae1e8bd5a349f92b7bf1" FOREIGN KEY ("EMP_POSITION_ID") REFERENCES "EMPLOYEE_POSITION"("EMP_POSITION_ID") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "EMPLOYEE" DROP CONSTRAINT "FK_3bd2287ae1e8bd5a349f92b7bf1"`);
        await queryRunner.query(`ALTER TABLE "EMPLOYEE_PHOTO" DROP CONSTRAINT "FK_ddb5a7237a7a86409ce365462c8"`);
        await queryRunner.query(`DROP TABLE "EMPLOYEE"`);
        await queryRunner.query(`DROP TABLE "EMPLOYEE_PHOTO"`);
        await queryRunner.query(`DROP TABLE "EMPLOYEE_POSITION"`);
    }

}
