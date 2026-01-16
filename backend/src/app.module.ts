import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { MoviesModule } from './movies/movies.module';
import { ReviewsModule } from './reviews/reviews.module';
import { AuthModule } from './auth/auth.module';
import { User } from './users/entities/user.entity';
import { Movie } from './movies/entities/movie.entity';
import { Review } from './reviews/entities/review.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'cineverse.db', // This file will appear in your root folder
      entities: [User, Movie, Review],
      synchronize: true, // Auto-creates tables (good for dev, bad for production)
    }),
    UsersModule,
    MoviesModule,
    ReviewsModule,
    AuthModule,
  ],
})
export class AppModule {}