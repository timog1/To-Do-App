
import { IsBoolean, IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';
export class ToDoDto {
    @IsOptional()
    @IsInt()
    id?: number;

    @IsString()
    @IsNotEmpty()
    title: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsBoolean()
    done?: boolean;
}