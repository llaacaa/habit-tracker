import { IsInt, IsNotEmpty, IsString, Max, Min } from "class-validator";

export class CreateHabitDto {
    @IsString()
    @IsNotEmpty()
    readonly name: string;

    @IsInt()
    @IsNotEmpty()
    @Min(0)
    @Max(7)
    readonly targetPerWeek: number;
}