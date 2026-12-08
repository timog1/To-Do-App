import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
} from 'typeorm';

@Entity('ToDo')
export class ToDoDataTransferModel {
    @PrimaryGeneratedColumn()
    public id: number;

    @Column()
    Text : string;

    @Column()
    Title : string;

    @Column({ default: false })
    Done: boolean;
}