import { NotFoundException } from '@nestjs/common';
import type { Repository } from 'typeorm';
import { describe, expect, it, vi } from 'vitest';
import { ToDoId } from '../src/application/domain/models/ToDoId.js';
import { toDo } from '../src/application/domain/models/ToDo.js';
import { ToDoDataTransferModel } from '../src/adapters/Out/ToDoDataTransferModel.js';
import { ToDoPersistenceAdapter } from '../src/adapters/Out/ToDoPersistenceAdapter.js';

describe('ToDoPersistenceAdapter', () => {
    it('returns a not-found exception when a ToDo does not exist', async () => {
        const repository = {
            findOne: vi.fn().mockResolvedValue(null),
        } as unknown as Repository<ToDoDataTransferModel>;
        const adapter = new ToDoPersistenceAdapter(repository);

        await expect(adapter.getToDoById(new ToDoId(7))).rejects.toBeInstanceOf(NotFoundException);
    });

    it('returns a not-found exception when updating a missing ToDo', async () => {
        const repository = {
            update: vi.fn().mockResolvedValue({ affected: 0 }),
        } as unknown as Repository<ToDoDataTransferModel>;
        const adapter = new ToDoPersistenceAdapter(repository);
        const todo = new toDo('Title', new ToDoId(7), 'Description', false);

        await expect(adapter.updateToDo(todo)).rejects.toBeInstanceOf(NotFoundException);
    });
});