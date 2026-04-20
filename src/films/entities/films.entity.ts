import {Entity, Column, PrimaryGeneratedColumn} from 'typeorm';
@Entity()
export class Film{
    @PrimaryGeneratedColumn()
    id !: number

    @Column()
    title !: string

    @Column()
    genre !: string

    @Column()
    description !: string

    @Column()
    rating !: number

    @Column()
    year !: number

    @Column()
    posterUrl !: string
}