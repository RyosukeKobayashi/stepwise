import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Req,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto, UpdateUserDto } from './dto';
// import { CognitoAuthGuard } from '../auth/cognito-auth.guard';

@Controller('users')
// @UseGuards(CognitoAuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  async getProfile(@Req() req: any) {
    // Cognito user ID will be available as req.user.sub
    const cognitoUserId = req.user?.sub || 'test-user-id';
    return this.usersService.findByCognitoId(cognitoUserId);
  }

  @Put('profile')
  async updateProfile(@Req() req: any, @Body() updateUserDto: UpdateUserDto) {
    const cognitoUserId = req.user?.sub || 'test-user-id';
    return this.usersService.updateProfile(cognitoUserId, updateUserDto);
  }

  @Post('initialize')
  async initializeUser(@Body() createUserDto: CreateUserDto) {
    // This endpoint will be called by Cognito Post Confirmation Lambda
    return this.usersService.createUser(createUserDto);
  }

  @Delete('profile')
  async deleteProfile(@Req() req: any) {
    const cognitoUserId = req.user?.sub || 'test-user-id';
    return this.usersService.deleteUser(cognitoUserId);
  }

  @Get('stats')
  async getUserStats(@Req() req: any) {
    const cognitoUserId = req.user?.sub || 'test-user-id';
    return this.usersService.getUserStats(cognitoUserId);
  }
}