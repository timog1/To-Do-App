import { describe, expect, it, vi } from 'vitest';
import { toDo } from '../src/application/domain/models/ToDo.js';
import { ToDoId } from '../src/application/domain/models/ToDoId.js';
import { ToDoResult } from '../src/application/domain/results/ToDos/ToDoResult.js';
import { ToDosResult } from '../src/application/domain/results/ToDos/TodosResults.js';
import type { CreateToDoUseCaseInterface } from '../src/application/ports/in/CreateToDoUseCase.interface.js';
import type { DeleteToDoUseCaseInterface } from '../src/application/ports/in/DeleteToDoUseCase.interface.js';
import type { GetToDoUseCaseInterface } from '../src/application/ports/in/GetToDoUseCase.interface.js';
import type { GetToDosUseCaseInterface } from '../src/application/ports/in/GetToDosUseCase.interface.js';
import type { UpdateToDoUseCaseInterface } from '../src/application/ports/in/UpdateToDoUseCase.interface.js';
import { ToDoServiceAdapter } from '../src/adapters/In_api/adapter/ToDoServiceAdapter.js';

describe('ToDoServiceAdapter', () => {
    it('includes done in serialized list results', async () => {
        const getToDosUseCase = {
            getToDos: vi.fn().mockResolvedValue(new ToDosResult([
                new toDo('Finished', new ToDoId(7), 'Already done', true),
                new toDo('Pending', new ToDoId(8), 'Not done yet', false),
            ])),
        } as unknown as GetToDosUseCaseInterface;
        const adapter = new ToDoServiceAdapter(
            {} as CreateToDoUseCaseInterface,
            {} as DeleteToDoUseCaseInterface,
            {} as GetToDoUseCaseInterface,
            getToDosUseCase,
            {} as UpdateToDoUseCaseInterface,
        );

        const response = JSON.parse(JSON.stringify(await adapter.findAll()));

        expect(response).toEqual([
            { id: 7, title: 'Finished', description: 'Already done', done: true },
            { id: 8, title: 'Pending', description: 'Not done yet', done: false },
        ]);
    });

    it('preserves omitted fields when updating a ToDo', async () => {
        const existing = new toDo('Original title', new ToDoId(7), 'Original description', false);
        const getToDoUseCase = {
            getToDoById: vi.fn().mockResolvedValue(new ToDoResult(existing)),
        } as unknown as GetToDoUseCaseInterface;
        const updateToDoUseCase = {
            updateToDo: vi.fn().mockResolvedValue(undefined),
        } as unknown as UpdateToDoUseCaseInterface;
        const adapter = new ToDoServiceAdapter(
            {} as CreateToDoUseCaseInterface,
            {} as DeleteToDoUseCaseInterface,
            getToDoUseCase,
            {} as GetToDosUseCaseInterface,
            updateToDoUseCase,
        );

        await adapter.update(7, { description: 'Updated description', done: true });

        expect(getToDoUseCase.getToDoById).toHaveBeenCalledWith(new ToDoId(7));
        expect(updateToDoUseCase.updateToDo).toHaveBeenCalledWith(expect.objectContaining({
            id: new ToDoId(7),
            Title: 'Original title',
            Text: 'Updated description',
            Done: true,
        }));
    });
});