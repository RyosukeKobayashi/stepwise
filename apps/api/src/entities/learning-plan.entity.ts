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
import { LearningGoal } from './learning-goal.entity';
import { PlanItem } from './plan-item.entity';

export enum PlanStatus {
  DRAFT = 'draft',
  ACTIVE = 'active',
  COMPLETED = 'completed',
  ARCHIVED = 'archived',
}

export enum PlanType {
  AI_GENERATED = 'ai_generated',
  USER_CREATED = 'user_created',
  TEMPLATE = 'template',
}

@Entity('learning_plans')
export class LearningPlan {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  goal_id: string;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    type: 'enum',
    enum: PlanType,
    default: PlanType.USER_CREATED,
  })
  plan_type: PlanType;

  @Column({
    type: 'enum',
    enum: PlanStatus,
    default: PlanStatus.DRAFT,
  })
  status: PlanStatus;

  @Column({ type: 'date', nullable: true })
  start_date: Date;

  @Column({ type: 'date', nullable: true })
  end_date: Date;

  @Column({ type: 'int', default: 0 })
  estimated_hours: number;

  @Column({ type: 'int', default: 0 })
  completed_items: number;

  @Column({ type: 'int', default: 0 })
  total_items: number;

  @Column({ type: 'jsonb', nullable: true })
  ai_metadata: {
    generation_prompt?: string;
    model_version?: string;
    confidence_score?: number;
    customizations?: Record<string, any>;
  };

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @DeleteDateColumn()
  deleted_at: Date;

  @ManyToOne(() => LearningGoal, (goal) => goal.learning_plans, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'goal_id' })
  goal: LearningGoal;

  @OneToMany(() => PlanItem, (item) => item.plan)
  plan_items: PlanItem[];
}