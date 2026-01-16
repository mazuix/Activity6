import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Review } from '../../reviews/entities/review.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column()
  password: string; // We will encrypt this later

  @Column({ default: 'user' })
  role: string; // 'admin' or 'user'

  @OneToMany(() => Review, (review) => review.user)
  reviews: Review[];
}