import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { MoviesService } from './movies.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';

@Controller()
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @MessagePattern({ cmd: 'create_movie' })
  async create(@Payload() createMovieDto: CreateMovieDto) {
    return await this.moviesService.create(createMovieDto);
  }

  @MessagePattern({ cmd: 'get_all_movies' })
  async findAll() {
    return await this.moviesService.findAll();
  }

  @MessagePattern({ cmd: 'get_movie_by_id' })
  async findOne(@Payload() id: number) {
    return await this.moviesService.findOne(id);
  }

  @MessagePattern({ cmd: 'update_movie' })
  async update(@Payload() data: { id: number; updateMovieDto: UpdateMovieDto }) {
    return await this.moviesService.update(data.id, data.updateMovieDto);
  }

  @MessagePattern({ cmd: 'delete_movie' })
  async remove(@Payload() id: number) {
    return await this.moviesService.remove(id);
  }
}
