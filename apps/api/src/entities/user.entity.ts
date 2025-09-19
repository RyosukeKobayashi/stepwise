import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToMany,
} from 'typeorm';
import { LearningGoal } from './learning-goal.entity';
import { LearningLog } from './learning-log.entity';
import { AiChatHistory } from './ai-chat-history.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  cognito_user_id: string;

  @Column({ nullable: true })
  display_name: string;

  @Column({ type: 'jsonb', nullable: true })
  preferences: {
    notification_enabled?: boolean;
    preferred_study_time?: string;
    theme?: 'light' | 'dark' | 'auto';
    language?: string;
  };

  @Column({ type: 'jsonb', nullable: true })
  profile: {
    timezone?: string;
    learning_style?: string;
    experience_level?: string;
  };

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @DeleteDateColumn()
  deleted_at: Date;

  @OneToMany(() => LearningGoal, (goal) => goal.user)
  learning_goals: LearningGoal[];

  @OneToMany(() => LearningLog, (log) => log.user)
  learning_logs: LearningLog[];

  @OneToMany(() => AiChatHistory, (chat) => chat.user)
  ai_chat_histories: AiChatHistory[];
}