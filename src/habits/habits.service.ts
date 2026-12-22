import { Injectable } from '@nestjs/common';

type Habit = {
    id: number,
    name: string
}

@Injectable()
export class HabitsService {
    findAll(): Habit[] {
        return [
            {
                id: 1,
                name: "Workout"
            },
            {
                id: 2,
                name: "Cooking"
            }
        ]
    }
}
