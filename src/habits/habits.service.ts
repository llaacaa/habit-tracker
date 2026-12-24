import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { CreateHabitDto } from './dto/create-habit.dto.js';
import { Habit } from './habit.entity.js';


@Injectable()
export class HabitsService {
    constructor(@InjectRepository(Habit) private readonly habitRepository: Repository<Habit>) {
    }

    findAll(): Promise<Habit[]> {
        return this.habitRepository.find();
    }

    async findOne(id: number) {
        const habit: Habit | null = await this.habitRepository.findOneBy({ id });
        if (!habit) {
            throw new NotFoundException(`Habit with ID: ${id} not found`);
        }
        return habit;
    }

    async create(dto: CreateHabitDto) {
        const habit: Habit = this.habitRepository.create(dto);

        try {
            return await this.habitRepository.save(habit);
        } catch (error) {
            if (error instanceof QueryFailedError && (error.driverError as any).code === '23505') {
                throw new ConflictException('A habit with this name already exists');
            }
            throw error;
        }
    }
}

