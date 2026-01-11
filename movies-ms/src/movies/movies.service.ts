import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';

@Injectable()
export class MoviesService {
  constructor(private prisma: PrismaService) {}

  async create(createMovieDto: CreateMovieDto) {
    return await this.prisma.movie.create({
      data: {
        ...createMovieDto,
        releaseDate: new Date(createMovieDto.releaseDate),
      },
    });
  }

  async findAll() {
    return await this.prisma.movie.findMany();
  }

  async findOne(id: number) {
    const movie = await this.prisma.movie.findUnique({
      where: { id },
    });

    if (!movie) {
      throw new NotFoundException(`Movie with ID ${id} not found`);
    }

    return movie;
  }

  async update(id: number, updateMovieDto: UpdateMovieDto) {
    await this.findOne(id);

    return await this.prisma.movie.update({
      where: { id },
      data: {
        ...updateMovieDto,
        releaseDate: updateMovieDto.releaseDate
          ? new Date(updateMovieDto.releaseDate)
          : undefined,
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return await this.prisma.movie.delete({
      where: { id },
    });
  }
}
