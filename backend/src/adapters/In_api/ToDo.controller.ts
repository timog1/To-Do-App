import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Post,
    Put,
    HttpCode,
    HttpStatus,
    ParseIntPipe,
} from '@nestjs/common';



import {ToDoServiceAdapter} from "./adapter/ToDoServiceAdapter.js";
import {CreateToDoDto} from "./models/CreateToDoDTO.js";
import {UpdateToDoDto} from "./models/UpdateToDoDTO.js";

@Controller('todos')
export class ToDoController {

    constructor(
        private readonly toDoServiceAdapter: ToDoServiceAdapter,
    ) {}

    // GET /todo
    @Get()
    async getToDos() {
        return await this.toDoServiceAdapter.findAll()
    }

    // GET /todo/123
    @Get(':id')
    async getToDoById(
        @Param('id', ParseIntPipe) id: number,
    ) {
        return await this.toDoServiceAdapter.findOne(id)
    }

    // POST /todo
    @Post()
    async createToDo(
        @Body() createToDoDto: CreateToDoDto,
    ) {
        return await this.toDoServiceAdapter.create(createToDoDto);
    }

    // PUT /todo/123
    @Put(':id')
    async updateToDo(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateToDoDto: UpdateToDoDto,
    ) {
        return await this.toDoServiceAdapter.update(id, updateToDoDto);
    }

    // DELETE /todo/123
    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    async deleteToDo(
        @Param('id', ParseIntPipe) id: number,
    ) {
        return await this.toDoServiceAdapter.remove(id);
    }
}
