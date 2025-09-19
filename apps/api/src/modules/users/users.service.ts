import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../../entities/user.entity';
import { CreateUserDto, UpdateUserDto } from './dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async createUser(createUserDto: CreateUserDto): Promise<User> {
    const existingUser = await this.userRepository.findOne({
      where: { cognito_user_id: createUserDto.cognito_user_id },
    });

    if (existingUser) {
      return existingUser;
    }

    const user = this.userRepository.create({
      ...createUserDto,
      preferences: {
        notification_enabled: true,
        theme: 'auto',
        ...createUserDto.preferences,
      },
    });

    return this.userRepository.save(user);
  }

  async findByCognitoId(cognitoUserId: string): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { cognito_user_id: cognitoUserId },
      relations: ['learning_goals', 'learning_logs'],
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async updateProfile(
    cognitoUserId: string,
    updateUserDto: UpdateUserDto,
  ): Promise<User> {
    const user = await this.findByCognitoId(cognitoUserId);
    
    // Merge existing preferences with new ones
    const updatedPreferences = {
      ...user.preferences,
      ...updateUserDto.preferences,
    };

    const updatedProfile = {
      ...user.profile,
      ...updateUserDto.profile,
    };

    await this.userRepository.update(user.id, {
      ...updateUserDto,
      preferences: updatedPreferences,
      profile: updatedProfile,
    });

    return this.findByCognitoId(cognitoUserId);
  }

  async deleteUser(cognitoUserId: string): Promise<void> {
    const user = await this.findByCognitoId(cognitoUserId);
    await this.userRepository.softDelete(user.id);
  }

  async getUserStats(cognitoUserId: string) {
    const user = await this.userRepository
      .createQueryBuilder('user')
      .leftJoin('user.learning_goals', 'goals')
      .leftJoin('user.learning_logs', 'logs')
      .select([
        'user.id',
        'user.display_name',
        'user.created_at',
      ])
      .addSelect('COUNT(DISTINCT goals.id)', 'total_goals')
      .addSelect('COUNT(DISTINCT logs.id)', 'total_sessions')
      .addSelect('COALESCE(SUM(logs.duration_minutes), 0)', 'total_study_minutes')
      .where('user.cognito_user_id = :cognitoUserId', { cognitoUserId })
      .groupBy('user.id')
      .getRawOne();

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return {
      display_name: user.user_display_name,
      member_since: user.user_created_at,
      total_goals: parseInt(user.total_goals) || 0,
      total_sessions: parseInt(user.total_sessions) || 0,
      total_study_hours: Math.round((parseInt(user.total_study_minutes) || 0) / 60 * 10) / 10,
    };
  }
}