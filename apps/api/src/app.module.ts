import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import {
  User,
  LearningGoal,
  LearningPlan,
  PlanItem,
  LearningLog,
  AiChatHistory,
} from './entities';
import { UsersModule } from './modules/users/users.module';
import { LearningGoalsModule } from './modules/learning-goals/learning-goals.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DATABASE_HOST || 'localhost',
      port: parseInt(process.env.DATABASE_PORT || '5432'),
      username: process.env.DATABASE_USERNAME || 'stepwise',
      password: process.env.DATABASE_PASSWORD || 'password',
      database: process.env.DATABASE_NAME || 'stepwise_dev',
      entities: [User, LearningGoal, LearningPlan, PlanItem, LearningLog, AiChatHistory],
      synchronize: process.env.NODE_ENV === 'development',
      logging: process.env.NODE_ENV === 'development',
    }),
    UsersModule,
    LearningGoalsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
