import { ApiProperty } from '@nestjs/swagger';
import { ArticleResponseWrapperDto } from './article.response.dto';
import { Prisma } from '@prisma/client';

export class ArticlesResponseWrapperDto {
  @ApiProperty({
    description: 'Articles',
    type: [ArticleResponseWrapperDto],
  })
  articles: ArticleResponseWrapperDto[];

  @ApiProperty({
    description: 'Articles count',
    type: Number,
  })
  articlesCount: number;

  constructor(
    articles: Prisma.ArticleGetPayload<{
      include: {
        author: true;
        tagList: true;
      };
    }>[],
  ) {
    this.articles = articles.map((article) => {
      return new ArticleResponseWrapperDto(article);
    });
    this.articlesCount = articles.length + 1;
  }
}
