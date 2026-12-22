import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateHabitDto } from './dto/create-habit.dto.js';

type Habit = {
    id: number,
    name: string,
    targetPerWeek: number,
}

@Injectable()
export class HabitsService {
    private habits: Habit[];

    private nextId: number;

    constructor() {
        this.habits = [
            {
                id: 1,
                name: "Workout",
                targetPerWeek: 3,
            },
            {
                id: 2,
                name: "Cooking",
                targetPerWeek: 5
            }
        ]
        this.nextId = 3;
    }

    findAll(): Habit[] {
        return this.habits;
    }

    findOne(id: number) {
        const habit = this.habits.find(habit => habit.id == id);
        if (!habit) {
            throw new NotFoundException(`Habit with ID: ${id} not found`);
        }
        return habit;
    }

    create(dto: CreateHabitDto) {
        const newHabit: Habit = { id: this.nextId++, ...dto };
        this.habits.push(newHabit);
        return newHabit;
    }
}

