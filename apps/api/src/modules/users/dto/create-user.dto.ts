import { IsString, IsOptional, IsObject } from 'class-validator';

export class CreateUserDto {
  @IsString()
  cognito_user_id: string;

  @IsOptional()
  @IsString()
  display_name?: string;

  @IsOptional()
  @IsObject()
  preferences?: {
    notification_enabled?: boolean;
    preferred_study_time?: string;
    theme?: 'light' | 'dark' | 'auto';
    language?: string;
  };

  @IsOptional()
  @IsObject()
  profile?: {
    timezone?: string;
    learning_style?: string;
    experience_level?: string;
  };
}