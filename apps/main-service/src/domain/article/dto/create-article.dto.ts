import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

export class CreateArticleDto {
  @ApiProperty({
    description: 'Title of the article',
    example: 'How to train your dragon',
    type: String,
  })
  @IsNotEmpty()
  @IsString()
  title: string;

  @ApiProperty({
    description: 'Description of the article',
    example: 'Ever wonder how?',
    type: String,
  })
  @IsNotEmpty()
  @IsString()
  description: string;

  @ApiProperty({
    description: 'Body of the article',
    example: 'You have to believe',
    type: String,
  })
  @IsNotEmpty()
  @IsString()
  body: string;

  @ApiPropertyOptional({
    description: 'List of tags',
    example: '["reactjs", "angularjs"]',
    type: Array,
  })
  @IsOptional()
  @IsArray()
  tagList?: string[];
}

export class RequestCreateArticleDto {
  @ApiProperty({
    description: 'Article data',
    type: CreateArticleDto,
  })
  @IsNotEmpty()
  @ValidateNested()
  @Type(() => CreateArticleDto)
  article: CreateArticleDto;
}
