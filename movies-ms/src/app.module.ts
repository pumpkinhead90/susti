import { Module } from '@nestjs/common';
import { MoviesModule } from './movies/movies.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, MoviesModule],
})
export class AppModule {}
