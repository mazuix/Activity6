import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './entities/review.entity';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private reviewRepository: Repository<Review>,
  ) {}

  // 1. Create a Review
  async create(createReviewDto: any, user: any) {
    const review = this.reviewRepository.create({
      ...createReviewDto,
      user: { id: user.userId }, // Link to the logged-in user
      movie: { id: createReviewDto.movieId }, // Link to the movie
    });
    return this.reviewRepository.save(review);
  }

  // 2. Find All (Optional, good for Admin to see everything)
  findAll() {
    return this.reviewRepository.find({ relations: ['user', 'movie'] });
  }

  // 3. Delete Review (Admin only)
  async remove(id: number) {
    const review = await this.reviewRepository.findOne({ where: { id } });
    if (!review) throw new NotFoundException('Review not found');
    return this.reviewRepository.remove(review);
  }
}