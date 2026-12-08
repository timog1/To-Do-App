import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CreateToDoTable1796122260000 } from './adapters/Out/migrations/CreateToDoTable1796122260000.js';
import { AddToDoDone1796122270000 } from './adapters/Out/migrations/AddToDoDone1796122270000.js';
import { ToDoModule } from './todo/todo.module.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST ?? process.env.DATABASE_HOST ?? 'localhost',
      port: Number(process.env.DB_PORT ?? process.env.DATABASE_PORT ?? 5432),
      username: process.env.DB_USER ?? process.env.DATABASE_USER ?? 'postgres',
      password: process.env.DB_PASSWORD ?? process.env.DATABASE_PASSWORD ?? 'postgres',
      database: process.env.DB_NAME ?? process.env.DATABASE_NAME ?? 'postgres',
      autoLoadEntities: true,
      migrations: [CreateToDoTable1796122260000, AddToDoDone1796122270000],
      migrationsRun: true,
      synchronize: false,
    }),

    ToDoModule,
  ],
})
export class AppModule {}

