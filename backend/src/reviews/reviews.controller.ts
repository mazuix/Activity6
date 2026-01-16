import { Controller, Get, Post, Body, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('reviews')
@UseGuards(JwtAuthGuard, RolesGuard) // Protect all routes
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Post()
  create(@Body() createReviewDto: any, @Request() req) {
    // req.user comes from the JWT token (added by JwtStrategy)
    return this.reviewsService.create(createReviewDto, req.user);
  }

  @Get()
  @Roles('admin') // Only Admin needs to see a giant list of ALL reviews usually
  findAll() {
    return this.reviewsService.findAll();
  }

  @Delete(':id')
  @Roles('admin') // Only Admin can delete reviews
  remove(@Param('id') id: string) {
    return this.reviewsService.remove(+id);
  }
}