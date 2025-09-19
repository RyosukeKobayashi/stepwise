import { IsString, IsOptional, IsEnum, IsInt, IsDateString, IsObject, Min } from 'class-validator';
import { GoalCategory } from '../../../entities/learning-goal.entity';

export class CreateLearningGoalDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsEnum(GoalCategory)
  category: GoalCategory;

  @IsOptional()
  @IsDateString()
  target_date?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  target_hours?: number;

  @IsOptional()
  @IsObject()
  metadata?: {
    difficulty_level?: 'beginner' | 'intermediate' | 'advanced';
    tags?: string[];
    external_links?: string[];
    notes?: string;
  };
}