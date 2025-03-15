import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsOptional, IsString } from 'class-validator';

export class FindArticlesDto {
  @ApiPropertyOptional({
    description: 'Tag',
    type: String,
  })
  @IsOptional()
  @IsString()
  tag: string;

  @ApiPropertyOptional({
    description: 'Author username',
    type: String,
  })
  @IsOptional()
  @IsString()
  author: string;

  @IsOptional()
  @IsString()
  favorited: string;

  @ApiPropertyOptional({
    description: 'Limit',
    type: Number,
  })
  @IsOptional()
  @Type(() => Number)
  limit: number;

  @ApiPropertyOptional({
    description: 'Offset',
    type: Number,
  })
  @Type(() => Number)
  @IsOptional()
  offset: number;
}
