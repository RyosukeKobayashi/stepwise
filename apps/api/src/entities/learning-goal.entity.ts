import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';
import { LearningPlan } from './learning-plan.entity';

export enum GoalStatus {
  ACTIVE = 'active',
  COMPLETED = 'completed',
  PAUSED = 'paused',
  CANCELLED = 'cancelled',
}

export enum GoalCategory {
  PROGRAMMING = 'programming',
  LANGUAGE = 'language',
  CERTIFICATION = 'certification',
  ACADEMIC = 'academic',
  SKILL = 'skill',
  OTHER = 'other',
}

@Entity('learning_goals')
export class LearningGoal {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  user_id: string;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    type: 'enum',
    enum: GoalCategory,
    default: GoalCategory.OTHER,
  })
  category: GoalCategory;

  @Column({
    type: 'enum',
    enum: GoalStatus,
    default: GoalStatus.ACTIVE,
  })
  status: GoalStatus;

  @Column({ type: 'date', nullable: true })
  target_date: Date;

  @Column({ type: 'int', default: 0 })
  target_hours: number;

  @Column({ type: 'int', default: 0 })
  current_progress: number;

  @Column({ type: 'jsonb', nullable: true })
  metadata: {
    difficulty_level?: 'beginner' | 'intermediate' | 'advanced';
    tags?: string[];
    external_links?: string[];
    notes?: string;
  };

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @DeleteDateColumn()
  deleted_at: Date;

  @ManyToOne(() => User, (user) => user.learning_goals, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToMany(() => LearningPlan, (plan) => plan.goal)
  learning_plans: LearningPlan[];
}