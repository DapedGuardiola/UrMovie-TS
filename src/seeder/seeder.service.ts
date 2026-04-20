import { Injectable, OnModuleInit } from '@nestjs/common';
import { FilmsService } from './../films/films.service';
import { CreateFilmsDTO } from 'src/films/dto/create-film.dto';
import { join } from 'path';
import * as fs from 'fs';

interface Seeder{
    films: CreateFilmsDTO[];
}

@Injectable()
export class SeederService implements OnModuleInit{
constructor(
    private readonly filmsService: FilmsService,
){}


async onModuleInit() {
    const rawData = fs.readFileSync(join(process.cwd(),'assets','rawdata.json'),'utf-8');
    const seedData =  JSON.parse(rawData) as Seeder;

    await this.filmsSeeder(seedData.films);
}

async filmsSeeder(films: any){
    const isEmpty = await this.filmsService.isEmpty();
    if(isEmpty){
        await this.filmsService.create(films);
    }
}

}