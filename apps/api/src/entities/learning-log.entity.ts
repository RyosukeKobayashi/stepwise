import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';
import { PlanItem } from './plan-item.entity';

export enum LogType {
  STUDY_SESSION = 'study_session',
  QUIZ_COMPLETED = 'quiz_completed',
  MILESTONE_REACHED = 'milestone_reached',
  GOAL_COMPLETED = 'goal_completed',
  BREAK_TAKEN = 'break_taken',
  NOTE_ADDED = 'note_added',
}

@Entity('learning_logs')
export class LearningLog {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  user_id: string;

  @Column({ nullable: true })
  plan_item_id: string;

  @Column({
    type: 'enum',
    enum: LogType,
    default: LogType.STUDY_SESSION,
  })
  log_type: LogType;

  @Column({ type: 'timestamp' })
  start_time: Date;

  @Column({ type: 'timestamp', nullable: true })
  end_time: Date;

  @Column({ type: 'int', default: 0 })
  duration_minutes: number;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @Column({ type: 'jsonb', nullable: true })
  activity_data: {
    topics_covered?: string[];
    difficulty_rating?: number; // 1-5 scale
    focus_rating?: number; // 1-5 scale
    quiz_score?: number;
    errors_made?: string[];
    break_reasons?: string[];
    mood?: 'excellent' | 'good' | 'okay' | 'poor';
    environment?: string;
  };

  @Column({ type: 'jsonb', nullable: true })
  metadata: {
    device_type?: string;
    app_version?: string;
    session_interruptions?: number;
    auto_tracked?: boolean;
  };

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @DeleteDateColumn()
  deleted_at: Date;

  @ManyToOne(() => User, (user) => user.learning_logs, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => PlanItem, (item) => item.learning_logs, {
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'plan_item_id' })
  plan_item: PlanItem;
}