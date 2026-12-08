import { describe, expect, it } from 'vitest';
import { toDo } from '../../../application/domain/models/ToDo.js';
import { ToDoId } from '../../../application/domain/models/ToDoId.js';
import { CreateToDoDto } from '../models/CreateToDoDTO.js';
import { ToDoDto } from '../models/ToDoDto.js';
import { ToDoMapper } from './ToDoMapper.js';

describe('ToDoMapper', () => {
    it('creates new ToDos as not done without inventing an id', () => {
        const dto = Object.assign(new CreateToDoDto(), {
            title: 'Buy milk',
            description: 'Remember oat milk',
            done: true,
        });

        const result = ToDoMapper.toDomainModel(dto);

        expect(result).toMatchObject({
            Title: 'Buy milk',
            Text: 'Remember oat milk',
            Done: false,
        });
        expect(result.id).toBeUndefined();
    });

    it('maps a domain ToDo to an API DTO', () => {
        const todo = new toDo('Buy milk', new ToDoId(7), 'Remember oat milk', true);

        expect(ToDoMapper.toResultModel(todo)).toMatchObject({
            id: 7,
            title: 'Buy milk',
            description: 'Remember oat milk',
            done: true,
        });
    });

});