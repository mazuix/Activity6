import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsDateString, IsOptional } from 'class-validator';

export class CreateMovieDto {
  @ApiProperty({ 
    description: 'The title of the movie', 
    example: 'The Truman Show' 
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ 
    description: 'Full plot summary of the film', 
    example: 'An insurance salesman discovers his whole life is actually a reality TV show.' 
  })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ 
    description: 'Release date in YYYY-MM-DD format', 
    example: '1998-06-05' 
  })
  @IsDateString()
  releaseDate: string;

  @ApiProperty({ 
    description: 'URL of the movie poster image', 
    required: false, 
    example: 'https://m.media-amazon.com/images/I/61It6PYjVJL.jpg' 
  })
  @IsString()
  @IsOptional()
  posterUrl?: string; 
}