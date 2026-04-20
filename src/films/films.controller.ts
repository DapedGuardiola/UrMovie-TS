import { Controller, Get , Post,Render, Res } from '@nestjs/common';
import {FilmsService} from './films.service';

@Controller('films')
export class FilmsController {
    constructor(private readonly filmsService : FilmsService,){ }
    @Get()
    async findAll(){
        return this.filmsService.findAll();
    }
}
