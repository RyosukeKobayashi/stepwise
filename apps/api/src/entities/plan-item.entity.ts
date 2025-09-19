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
import { LearningPlan } from './learning-plan.entity';
import { LearningLog } from './learning-log.entity';

export enum ItemStatus {
  NOT_STARTED = 'not_started',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  SKIPPED = 'skipped',
}

export enum ItemType {
  READING = 'reading',
  VIDEO = 'video',
  PRACTICE = 'practice',
  QUIZ = 'quiz',
  PROJECT = 'project',
  DISCUSSION = 'discussion',
  OTHER = 'other',
}

@Entity('plan_items')
export class PlanItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  plan_id: string;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    type: 'enum',
    enum: ItemType,
    default: ItemType.OTHER,
  })
  item_type: ItemType;

  @Column({
    type: 'enum',
    enum: ItemStatus,
    default: ItemStatus.NOT_STARTED,
  })
  status: ItemStatus;

  @Column({ type: 'int', default: 0 })
  order_index: number;

  @Column({ type: 'int', nullable: true })
  estimated_minutes: number;

  @Column({ type: 'int', default: 0 })
  actual_minutes: number;

  @Column({ type: 'date', nullable: true })
  due_date: Date;

  @Column({ type: 'timestamp', nullable: true })
  completed_at: Date;

  @Column({ type: 'jsonb', nullable: true })
  content: {
    url?: string;
    file_path?: string;
    instructions?: string;
    quiz_questions?: Array<{
      question: string;
      options?: string[];
      correct_answer?: string | number;
    }>;
    resources?: string[];
  };

  @Column({ type: 'jsonb', nullable: true })
  progress_data: {
    completion_percentage?: number;
    quiz_score?: number;
    notes?: string;
    time_spent_minutes?: number;
  };

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @DeleteDateColumn()
  deleted_at: Date;

  @ManyToOne(() => LearningPlan, (plan) => plan.plan_items, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'plan_id' })
  plan: LearningPlan;

  @OneToMany(() => LearningLog, (log) => log.plan_item)
  learning_logs: LearningLog[];
}