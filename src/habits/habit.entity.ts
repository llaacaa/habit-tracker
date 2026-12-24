import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("Habit")
export class Habit {
    @PrimaryGeneratedColumn()
    id: number

    @Column({ unique: true})
    name: string

    @Column({type: 'int'})
    targetPerWeek: number
}