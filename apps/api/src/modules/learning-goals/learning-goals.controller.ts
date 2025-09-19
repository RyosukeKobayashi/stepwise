import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Req,
} from '@nestjs/common';
import { LearningGoalsService } from './learning-goals.service';
import { CreateLearningGoalDto, UpdateLearningGoalDto, QueryLearningGoalsDto } from './dto';
// import { CognitoAuthGuard } from '../auth/cognito-auth.guard';

@Controller('learning-goals')
// @UseGuards(CognitoAuthGuard)
export class LearningGoalsController {
  constructor(private readonly learningGoalsService: LearningGoalsService) {}

  @Get()
  async findAll(@Req() req: any, @Query() query: QueryLearningGoalsDto) {
    const cognitoUserId = req.user?.sub || 'test-user-id';
    return this.learningGoalsService.findAllByUser(cognitoUserId, query);
  }

  @Get(':id')
  async findOne(@Req() req: any, @Param('id') id: string) {
    const cognitoUserId = req.user?.sub || 'test-user-id';
    return this.learningGoalsService.findOne(cognitoUserId, id);
  }

  @Post()
  async create(@Req() req: any, @Body() createLearningGoalDto: CreateLearningGoalDto) {
    const cognitoUserId = req.user?.sub || 'test-user-id';
    return this.learningGoalsService.create(cognitoUserId, createLearningGoalDto);
  }

  @Put(':id')
  async update(
    @Req() req: any,
    @Param('id') id: string,
    @Body() updateLearningGoalDto: UpdateLearningGoalDto,
  ) {
    const cognitoUserId = req.user?.sub || 'test-user-id';
    return this.learningGoalsService.update(cognitoUserId, id, updateLearningGoalDto);
  }

  @Delete(':id')
  async remove(@Req() req: any, @Param('id') id: string) {
    const cognitoUserId = req.user?.sub || 'test-user-id';
    return this.learningGoalsService.remove(cognitoUserId, id);
  }

  @Get(':id/progress')
  async getProgress(@Req() req: any, @Param('id') id: string) {
    const cognitoUserId = req.user?.sub || 'test-user-id';
    return this.learningGoalsService.getProgress(cognitoUserId, id);
  }

  @Put(':id/status')
  async updateStatus(
    @Req() req: any,
    @Param('id') id: string,
    @Body('status') status: string,
  ) {
    const cognitoUserId = req.user?.sub || 'test-user-id';
    return this.learningGoalsService.updateStatus(cognitoUserId, id, status);
  }
}