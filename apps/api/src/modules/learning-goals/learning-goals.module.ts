import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LearningGoal } from '../../entities/learning-goal.entity';
import { User } from '../../entities/user.entity';
import { LearningGoalsController } from './learning-goals.controller';
import { LearningGoalsService } from './learning-goals.service';

@Module({
  imports: [TypeOrmModule.forFeature([LearningGoal, User])],
  controllers: [LearningGoalsController],
  providers: [LearningGoalsService],
  exports: [LearningGoalsService],
})
export class LearningGoalsModule {}