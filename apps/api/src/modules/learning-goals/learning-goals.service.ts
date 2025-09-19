import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LearningGoal, GoalStatus } from '../../entities/learning-goal.entity';
import { User } from '../../entities/user.entity';
import { CreateLearningGoalDto, UpdateLearningGoalDto, QueryLearningGoalsDto } from './dto';

@Injectable()
export class LearningGoalsService {
  constructor(
    @InjectRepository(LearningGoal)
    private readonly learningGoalRepository: Repository<LearningGoal>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async findAllByUser(cognitoUserId: string, query: QueryLearningGoalsDto) {
    const user = await this.userRepository.findOne({
      where: { cognito_user_id: cognitoUserId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const queryBuilder = this.learningGoalRepository
      .createQueryBuilder('goal')
      .where('goal.user_id = :userId', { userId: user.id })
      .leftJoinAndSelect('goal.learning_plans', 'plans')
      .orderBy('goal.created_at', 'DESC');

    if (query.status) {
      queryBuilder.andWhere('goal.status = :status', { status: query.status });
    }

    if (query.category) {
      queryBuilder.andWhere('goal.category = :category', { category: query.category });
    }

    const goals = await queryBuilder.getMany();

    return goals.map(goal => ({
      ...goal,
      progress_percentage: this.calculateProgressPercentage(goal),
    }));
  }

  async findOne(cognitoUserId: string, goalId: string) {
    const user = await this.userRepository.findOne({
      where: { cognito_user_id: cognitoUserId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const goal = await this.learningGoalRepository.findOne({
      where: { id: goalId, user_id: user.id },
      relations: ['learning_plans', 'learning_plans.plan_items'],
    });

    if (!goal) {
      throw new NotFoundException('Learning goal not found');
    }

    return {
      ...goal,
      progress_percentage: this.calculateProgressPercentage(goal),
    };
  }

  async create(cognitoUserId: string, createLearningGoalDto: CreateLearningGoalDto) {
    const user = await this.userRepository.findOne({
      where: { cognito_user_id: cognitoUserId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const goal = this.learningGoalRepository.create({
      ...createLearningGoalDto,
      user_id: user.id,
    });

    return this.learningGoalRepository.save(goal);
  }

  async update(
    cognitoUserId: string,
    goalId: string,
    updateLearningGoalDto: UpdateLearningGoalDto,
  ) {
    const goal = await this.findOne(cognitoUserId, goalId);
    
    await this.learningGoalRepository.update(goal.id, updateLearningGoalDto);
    
    return this.findOne(cognitoUserId, goalId);
  }

  async remove(cognitoUserId: string, goalId: string) {
    const goal = await this.findOne(cognitoUserId, goalId);
    await this.learningGoalRepository.softDelete(goal.id);
  }

  async updateStatus(cognitoUserId: string, goalId: string, status: string) {
    const goal = await this.findOne(cognitoUserId, goalId);
    
    await this.learningGoalRepository.update(goal.id, { status: status as GoalStatus });
    
    return this.findOne(cognitoUserId, goalId);
  }

  async getProgress(cognitoUserId: string, goalId: string) {
    const goal = await this.findOne(cognitoUserId, goalId);
    
    const totalItems = goal.learning_plans?.reduce(
      (total, plan) => total + (plan.plan_items?.length || 0),
      0
    ) || 0;
    
    const completedItems = goal.learning_plans?.reduce(
      (total, plan) => total + (plan.completed_items || 0),
      0
    ) || 0;
    
    return {
      goal_id: goalId,
      total_items: totalItems,
      completed_items: completedItems,
      progress_percentage: totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0,
      target_hours: goal.target_hours,
      current_progress: goal.current_progress,
      time_progress_percentage: goal.target_hours > 0 ? Math.round((goal.current_progress / goal.target_hours) * 100) : 0,
    };
  }

  private calculateProgressPercentage(goal: LearningGoal): number {
    if (goal.target_hours <= 0) return 0;
    return Math.round((goal.current_progress / goal.target_hours) * 100);
  }
}