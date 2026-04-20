import { Controller, Get , Post,Render, Res } from '@nestjs/common';
import {FilmsService} from './films.service';

@Controller('films')
export class FilmsController {
    constructor(private readonly filmsService : FilmsService,){ }
    @Get()
    @Render('movie_list')
    async findAll(){
        const films = await this.filmsService.findAll();
        console.log(films);
        return {films};
    }
}
