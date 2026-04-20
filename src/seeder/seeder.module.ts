import { Module } from '@nestjs/common';
import { SeederService } from './seeder.service';
import { SeederController } from './seeder.controller';
import { FilmsModule } from 'src/films/films.module';

@Module({
  imports : [FilmsModule],
  controllers: [SeederController],
  providers: [SeederService],
  exports : [SeederService],
})
export class SeederModule {}
