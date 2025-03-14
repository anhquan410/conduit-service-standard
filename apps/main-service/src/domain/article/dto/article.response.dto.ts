import { ApiProperty } from '@nestjs/swagger';
import { Prisma } from '@prisma/client';

export class AuthorResponseDto {
  @ApiProperty({
    description: 'Username of the author',
    example: 'jake',
    type: String,
  })
  username: string;

  @ApiProperty({
    description: 'Bio of the author',
    example: 'I work at statefarm',
    type: String,
  })
  bio: string;

  @ApiProperty({
    description: 'Image of the author',
    example: 'https://i.stack.imgur.com/xHWG8.jpg',
    type: String,
  })
  image: string;
}

export class ArticleResponseDto {
  @ApiProperty({
    description: 'Title of the article',
    example: 'How to train your dragon',
    type: String,
  })
  title: string;

  @ApiProperty({
    description: 'Description of the article',
    example: 'Ever wonder how?',
    type: String,
  })
  description: string;

  @ApiProperty({
    description: 'Body of the article',
    example: 'You have to believe',
    type: String,
  })
  body: string;

  @ApiProperty({
    description: 'List of tags',
    example: '["reactjs", "angularjs"]',
    type: Array,
  })
  tagList?: string[];

  @ApiProperty({
    description: 'Creation date of the article',
    example: '2021-08-01T00:00:00Z',
    type: Date,
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Update date of the article',
    example: '2021-08-01T00:00:00Z',
    type: Date,
  })
  updatedAt: Date;

  @ApiProperty({
    description: 'Favorite count of the article',
    example: 0,
    type: Number,
  })
  favoritesCount: number;

  @ApiProperty({
    description: 'Author of the article',
    type: AuthorResponseDto,
  })
  author: AuthorResponseDto;
}

export class ArticleResponseWrapperDto {
  @ApiProperty({
    description: 'User response',
    type: ArticleResponseDto,
  })
  article: ArticleResponseDto;

  constructor(
    article: Prisma.ArticleGetPayload<{
      include: {
        author: true;
        tagList: true;
      };
    }>,
  ) {
    this.article = {
      title: article.title,
      description: article.description,
      body: article.body,
      tagList: article.tagList.map((tag) => tag.name),
      createdAt: article.createdAt,
      updatedAt: article.updatedAt,
      favoritesCount: 0,
      author: {
        username: article.author.username,
        bio: article.author.bio,
        image: article.author.image,
      },
    };
  }
}
