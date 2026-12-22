import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { CreateHabitDto } from './dto/create-habit.dto.js';
import { HabitsService } from './habits.service.js';

@Controller('habits')
export class HabitsController {
    constructor(private readonly habitsService: HabitsService) { }

    @Get()
    getAllHabits() {
        return this.habitsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.habitsService.findOne(id);
    }

    @Post()
    createNewHabit(@Body() createHabitDto: CreateHabitDto) {
        return this.habitsService.create(createHabitDto);
    }

}
