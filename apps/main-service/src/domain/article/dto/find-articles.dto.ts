import { ApiPropertyOptional } from '@nestjs/swagger';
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
  limit: number;

  @ApiPropertyOptional({
    description: 'Offset',
    type: Number,
  })
  @IsOptional()
  offset: number;
}
