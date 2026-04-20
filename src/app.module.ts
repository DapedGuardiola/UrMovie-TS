import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { Film } from './films/entities/films.entity';
import { FilmsModule } from './films/films.module';
import { SeederModule } from './seeder/seeder.module';

@Module({
  imports: [ TypeOrmModule.forRoot({
    type: 'mysql',
    host:'localhost',
    port: 3306,
    username : 'root',
    password : '',
    database: 'urmovie',
    entities:[Film],
    synchronize: true,
  }), FilmsModule, SeederModule,
],
})
export class AppModule {}
