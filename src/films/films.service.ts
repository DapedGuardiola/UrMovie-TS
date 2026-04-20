import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateFilmsDTO } from './dto/create-film.dto';
import { Repository } from 'typeorm';
import { Film } from './entities/films.entity';

@Injectable()
export class FilmsService {
    constructor(
    @InjectRepository(Film)
    private filmsRepository: Repository<Film>,
    ){}

    async findAll() {
        return this.filmsRepository.find();
    }

    async findOne(id: number){
        return  this.filmsRepository.findOneBy({id});
    }
    async isEmpty(){
        const repoCount = await this.filmsRepository.count();
        return repoCount ===0;
    }
    async create(dto: CreateFilmsDTO[]){
        const films = await this.filmsRepository.create(dto);
        return await this.filmsRepository.save(films);
    }
}
