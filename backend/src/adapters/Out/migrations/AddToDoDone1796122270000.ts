import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class AddToDoDone1796122270000 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.addColumn(
            'ToDo',
            new TableColumn({
                name: 'Done',
                type: 'boolean',
                default: false,
            }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropColumn('ToDo', 'Done');
    }
}