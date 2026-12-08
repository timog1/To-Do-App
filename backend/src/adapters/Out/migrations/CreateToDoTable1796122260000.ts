import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateToDoTable1796122260000 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: 'ToDo',
                columns: [
                    {
                        name: 'id',
                        type: 'integer',
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: 'increment',
                    },
                    {
                        name: 'Text',
                        type: 'character varying',
                    },
                    {
                        name: 'Title',
                        type: 'character varying',
                    },
                ],
            }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('ToDo');
    }
}