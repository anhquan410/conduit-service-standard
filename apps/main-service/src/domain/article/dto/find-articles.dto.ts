import { IsOptional, IsString } from 'class-validator';

export class FindArticlesDto {
  @IsOptional()
  @IsString()
  tag: string;

  @IsOptional()
  @IsString()
  author: string;

  @IsOptional()
  @IsString()
  favorited: string;

  @IsOptional()
  limit: number;

  @IsOptional()
  offset: number;
}
