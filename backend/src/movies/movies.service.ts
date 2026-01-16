import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Movie } from './entities/movie.entity';

@Injectable()
export class MoviesService {
  constructor(
    @InjectRepository(Movie)
    private movieRepository: Repository<Movie>,
  ) {}

  // 1. Create (Admin only)
  async create(createMovieDto: any) {
    const movie = this.movieRepository.create(createMovieDto);
    return this.movieRepository.save(movie);
  }

  // 2. Find All + Calculate Average Rating
  // THIS IS THE FIXED PART
  async findAll() {
    // We get the raw data (ratings) and the entities (movies) separately
    const { entities, raw } = await this.movieRepository.createQueryBuilder('movie')
      .leftJoinAndSelect('movie.reviews', 'review')
      .loadRelationCountAndMap('movie.reviewCount', 'movie.reviews')
      .addSelect('AVG(review.rating)', 'averageRating')
      .groupBy('movie.id')
      .getRawAndEntities();

    // We merge them into a simple array that React can understand
    return entities.map((movie) => {
      const rawData = raw.find(r => r.movie_id === movie.id);
      return {
        ...movie,
        // Ensure averageRating is a number (or 0 if no reviews)
        averageRating: rawData && rawData.averageRating ? parseFloat(rawData.averageRating).toFixed(1) : 0
      };
    });
  }

  // 3. Find One
  async findOne(id: number) {
    const movie = await this.movieRepository.findOne({ 
      where: { id },
      relations: ['reviews', 'reviews.user'] 
    });
    if (!movie) throw new NotFoundException(`Movie #${id} not found`);
    return movie;
  }

  // 4. Update (Admin only)
  async update(id: number, updateMovieDto: any) {
    const movie = await this.findOne(id); // Check if exists
    Object.assign(movie, updateMovieDto);
    return this.movieRepository.save(movie);
  }

  // 5. Remove (Admin only)
  async remove(id: number) {
    const movie = await this.findOne(id); // Check if exists
    return this.movieRepository.remove(movie);
  }
}