import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // Import this
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User } from './entities/user.entity';   // Import this

@Module({
  imports: [TypeOrmModule.forFeature([User])],   // Add this line
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],                       // Add this (we need it for Auth later)
})
export class UsersModule {}