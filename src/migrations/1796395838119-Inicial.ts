import { MigrationInterface, QueryRunner } from "typeorm";

export class Inicial1796395838119 implements MigrationInterface {
    name = 'Inicial1796395838119'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."usuarios_rol_enum" AS ENUM('admin', 'usuario')`);
        await queryRunner.query(`CREATE TABLE "usuarios" ("id" SERIAL NOT NULL, "nombre" character varying(80) NOT NULL, "email" character varying NOT NULL, "password" character varying NOT NULL, "rol" "public"."usuarios_rol_enum" NOT NULL DEFAULT 'usuario', "creadoEn" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_446adfc18b35418aac32ae0b7b5" UNIQUE ("email"), CONSTRAINT "PK_d7281c63c176e152e4c531594a8" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "etiquetas" ("id" SERIAL NOT NULL, "texto" character varying(30) NOT NULL, CONSTRAINT "UQ_d1f8b68504707bf1429b1dd8b37" UNIQUE ("texto"), CONSTRAINT "PK_7ebf44885c27deb39c934e5560b" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "fotos" ("id" SERIAL NOT NULL, "titulo" character varying(100) NOT NULL, "descripcion" text, "calificacion" real NOT NULL DEFAULT '0', "ruta" character varying, "fotografo" text, "creadoEn" TIMESTAMP NOT NULL DEFAULT now(), "actualizadoEn" TIMESTAMP NOT NULL DEFAULT now(), "autorId" integer, "albumId" integer, CONSTRAINT "PK_929dc0abc9924e9f2797dbca023" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "albumes" ("id" SERIAL NOT NULL, "nombre" character varying(80) NOT NULL, CONSTRAINT "UQ_cc6344095f82eeeda3b967f07fd" UNIQUE ("nombre"), CONSTRAINT "PK_a50a199bc857f1f3c006f8ce424" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "fotos_etiquetas" ("foto_id" integer NOT NULL, "etiqueta_id" integer NOT NULL, CONSTRAINT "PK_aa9d2b2036351cd6ea51144c047" PRIMARY KEY ("foto_id", "etiqueta_id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_89b7c651ef62b88d848aa91e20" ON "fotos_etiquetas"  ("foto_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_43c86b7f4f5a37e082550c1ac8" ON "fotos_etiquetas"  ("etiqueta_id") `);
        await queryRunner.query(`ALTER TABLE "fotos" ADD CONSTRAINT "FK_4aa1fab6d9c1e8c40786b466e5d" FOREIGN KEY ("albumId") REFERENCES "albumes"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "fotos" ADD CONSTRAINT "FK_7247dbd22e9d5d63bcc2ac2ae71" FOREIGN KEY ("autorId") REFERENCES "usuarios"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "fotos_etiquetas" ADD CONSTRAINT "FK_89b7c651ef62b88d848aa91e206" FOREIGN KEY ("foto_id") REFERENCES "fotos"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "fotos_etiquetas" ADD CONSTRAINT "FK_43c86b7f4f5a37e082550c1ac81" FOREIGN KEY ("etiqueta_id") REFERENCES "etiquetas"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "fotos_etiquetas" DROP CONSTRAINT "FK_43c86b7f4f5a37e082550c1ac81"`);
        await queryRunner.query(`ALTER TABLE "fotos_etiquetas" DROP CONSTRAINT "FK_89b7c651ef62b88d848aa91e206"`);
        await queryRunner.query(`ALTER TABLE "fotos" DROP CONSTRAINT "FK_7247dbd22e9d5d63bcc2ac2ae71"`);
        await queryRunner.query(`ALTER TABLE "fotos" DROP CONSTRAINT "FK_4aa1fab6d9c1e8c40786b466e5d"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_43c86b7f4f5a37e082550c1ac8"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_89b7c651ef62b88d848aa91e20"`);
        await queryRunner.query(`DROP TABLE "fotos_etiquetas"`);
        await queryRunner.query(`DROP TABLE "albumes"`);
        await queryRunner.query(`DROP TABLE "fotos"`);
        await queryRunner.query(`DROP TABLE "etiquetas"`);
        await queryRunner.query(`DROP TABLE "usuarios"`);
        await queryRunner.query(`DROP TYPE "public"."usuarios_rol_enum"`);
    }

}
