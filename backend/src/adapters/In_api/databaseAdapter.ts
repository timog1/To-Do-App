
import {
    Injectable,
    OnModuleInit,
    OnModuleDestroy,
    BadRequestException,
} from '@nestjs/common';

import { Pool } from 'pg';

@Injectable()
export class DatabaseAdapter implements OnModuleInit, OnModuleDestroy {

    private pool = new Pool({
        host: process.env.DATABASE_HOST || 'HS',
        port: Number(process.env.DATABASE_PORT || 5432),
        user: process.env.DATABASE_USER || 'HS',
        password: process.env.DATABASE_PASSWORD || 'HS',
        database: process.env.DATABASE_NAME || 'HS',
    });

    async onModuleInit() {
        await this.pool.query('SELECT 1');
        console.log('Database connected!');
    }

    async onModuleDestroy() {
        await this.pool.end();
    }

    // Identifier validieren und quoten
    private identifier(value: string): string {
        if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(value)) {
            throw new BadRequestException('Invalid SQL identifier');
        }

        return `"${value}"`;
    }

    // Alle Einträge
    async getAll(table: string) {
        const result = await this.pool.query(
            `SELECT * FROM ${this.identifier(table)}`
        );

        return result.rows;
    }

    // Einzelnen Eintrag abrufen
    async get(table: string, id: number | string) {
        const result = await this.pool.query(
            `SELECT * FROM ${this.identifier(table)} WHERE id = $1`,
            [id]
        );

        return result.rows[0] ?? null;
    }

    // Eintrag erstellen
    async create(table: string, data: Record<string, any>) {
        const entries = Object.entries(data);

        if (entries.length === 0) {
            throw new BadRequestException('No data provided');
        }

        const columns = entries.map(([key]) => this.identifier(key));
        const values = entries.map(([, value]) => value);
        const placeholders = values.map((_, i) => `$${i + 1}`);

        const query = `
            INSERT INTO ${this.identifier(table)}
            (${columns.join(', ')})
            VALUES (${placeholders.join(', ')})
            RETURNING *
        `;

        const result = await this.pool.query(query, values);

        return result.rows[0];
    }

    // Eintrag aktualisieren
    async update(
        table: string,
        id: number | string,
        data: Record<string, any>
    ) {
        const entries = Object.entries(data);

        if (entries.length === 0) {
            throw new BadRequestException('No data provided');
        }

        const values = entries.map(([, value]) => value);

        const setClause = entries.map(
            ([key], i) => `${this.identifier(key)} = $${i + 1}`
        );

        values.push(id);

        const query = `
            UPDATE ${this.identifier(table)}
            SET ${setClause.join(', ')}
            WHERE id = $${values.length}
            RETURNING *
        `;

        const result = await this.pool.query(query, values);

        return result.rows[0] ?? null;
    }

    async delete(table: string, id: number | string) {
        const result = await this.pool.query(
            `DELETE FROM ${this.identifier(table)}
             WHERE id = $1
             RETURNING *`,
            [id]
        );

        return result.rows[0] ?? null;
    }
}
