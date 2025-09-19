import { IsOptional, IsEnum } from 'class-validator';
import { GoalCategory, GoalStatus } from '../../../entities/learning-goal.entity';

export class QueryLearningGoalsDto {
  @IsOptional()
  @IsEnum(GoalStatus)
  status?: GoalStatus;

  @IsOptional()
  @IsEnum(GoalCategory)
  category?: GoalCategory;
}