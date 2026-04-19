import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { FilmsModule } from './films/films.module';
import {Film} from './films/entities/film.entity';

@Module({
  imports: [ TypeOrmModule.forRoot({
    type: 'mysql',
    host:'localhost',
    port: 3306,
    username : 'root',
    password : '',
    database: 'urmovie.db',
    entities:[Film],
  }), FilmsModule,
],
})
export class AppModule {}
