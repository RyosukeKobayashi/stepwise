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

export enum MessageRole {
  USER = 'user',
  ASSISTANT = 'assistant',
  SYSTEM = 'system',
}

export enum ConversationType {
  COACHING = 'coaching',
  QUESTION = 'question',
  PLANNING = 'planning',
  FEEDBACK = 'feedback',
  MOTIVATION = 'motivation',
}

@Entity('ai_chat_history')
export class AiChatHistory {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  user_id: string;

  @Column({ nullable: true })
  conversation_id: string;

  @Column({
    type: 'enum',
    enum: MessageRole,
  })
  role: MessageRole;

  @Column({ type: 'text' })
  content: string;

  @Column({
    type: 'enum',
    enum: ConversationType,
    default: ConversationType.COACHING,
  })
  conversation_type: ConversationType;

  @Column({ type: 'jsonb', nullable: true })
  context_data: {
    current_goal_id?: string;
    current_plan_id?: string;
    current_item_id?: string;
    user_progress?: {
      completion_rate?: number;
      streak_days?: number;
      recent_activities?: string[];
    };
    intent?: string;
    entities?: Record<string, any>;
  };

  @Column({ type: 'jsonb', nullable: true })
  ai_metadata: {
    model_version?: string;
    tokens_used?: number;
    response_time_ms?: number;
    confidence_score?: number;
    function_calls?: Array<{
      name: string;
      arguments: Record<string, any>;
      result?: any;
    }>;
  };

  @Column({ type: 'boolean', default: false })
  is_sensitive: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @DeleteDateColumn()
  deleted_at: Date;

  @ManyToOne(() => User, (user) => user.ai_chat_histories, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'user_id' })
  user: User;
}