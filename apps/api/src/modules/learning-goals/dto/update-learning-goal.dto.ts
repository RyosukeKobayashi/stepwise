import { IsString, IsOptional, IsEnum, IsInt, IsDateString, IsObject, Min } from 'class-validator';
import { GoalCategory, GoalStatus } from '../../../entities/learning-goal.entity';

export class UpdateLearningGoalDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(GoalCategory)
  category?: GoalCategory;

  @IsOptional()
  @IsEnum(GoalStatus)
  status?: GoalStatus;

  @IsOptional()
  @IsDateString()
  target_date?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  target_hours?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  current_progress?: number;

  @IsOptional()
  @IsObject()
  metadata?: {
    difficulty_level?: 'beginner' | 'intermediate' | 'advanced';
    tags?: string[];
    external_links?: string[];
    notes?: string;
  };
}