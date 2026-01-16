import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Review } from '../../reviews/entities/review.entity';

@Entity()
export class Movie {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column('text')  
  description: string;

  @Column({ type: 'date' })  
  releaseDate: Date;

  @Column({ type: 'text', nullable: true }) 
  posterUrl: string;  

  @OneToMany(() => Review, (review) => review.movie)
  reviews: Review[];
}