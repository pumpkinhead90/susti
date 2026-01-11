import { Inject, Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, catchError } from 'rxjs';
import { throwError } from 'rxjs';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';

@Injectable()
export class MoviesService {
  constructor(
    @Inject('MOVIES_SERVICE') private client: ClientProxy,
  ) {}

  async create(createMovieDto: CreateMovieDto) {
    return await firstValueFrom(
      this.client.send({ cmd: 'create_movie' }, createMovieDto).pipe(
        catchError((error) => {
          return throwError(
            () =>
              new HttpException(
                error.message || 'Error creating movie',
                error.status || HttpStatus.INTERNAL_SERVER_ERROR,
              ),
          );
        }),
      ),
    );
  }

  async findAll() {
    return await firstValueFrom(
      this.client.send({ cmd: 'get_all_movies' }, {}).pipe(
        catchError((error) => {
          return throwError(
            () =>
              new HttpException(
                error.message || 'Error fetching movies',
                error.status || HttpStatus.INTERNAL_SERVER_ERROR,
              ),
          );
        }),
      ),
    );
  }

  async findOne(id: number) {
    return await firstValueFrom(
      this.client.send({ cmd: 'get_movie_by_id' }, id).pipe(
        catchError((error) => {
          return throwError(
            () =>
              new HttpException(
                error.message || 'Error fetching movie',
                error.status || HttpStatus.INTERNAL_SERVER_ERROR,
              ),
          );
        }),
      ),
    );
  }

  async update(id: number, updateMovieDto: UpdateMovieDto) {
    return await firstValueFrom(
      this.client.send({ cmd: 'update_movie' }, { id, updateMovieDto }).pipe(
        catchError((error) => {
          return throwError(
            () =>
              new HttpException(
                error.message || 'Error updating movie',
                error.status || HttpStatus.INTERNAL_SERVER_ERROR,
              ),
          );
        }),
      ),
    );
  }

  async remove(id: number) {
    return await firstValueFrom(
      this.client.send({ cmd: 'delete_movie' }, id).pipe(
        catchError((error) => {
          return throwError(
            () =>
              new HttpException(
                error.message || 'Error deleting movie',
                error.status || HttpStatus.INTERNAL_SERVER_ERROR,
              ),
          );
        }),
      ),
    );
  }
}
