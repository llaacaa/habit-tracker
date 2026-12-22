import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { HabitsService } from './habits.service.js';

@Controller('habits')
export class HabitsController {
    constructor(private readonly habitsService: HabitsService) { }

    @Get()
    getAllHabits() {
        return this.habitsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: unknown) {
        console.log(typeof id);
        const habit = this.getAllHabits().filter(habit => habit.id == id);
        return habit;
    }

}
