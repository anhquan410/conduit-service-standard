import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ArticleService } from './article.service';
import { RequestCreateArticleDto } from './dto/create-article.dto';
import { Identity } from '@nnpp/decorators/identity.decorator';
import { User } from '@prisma/client';
import { FindArticlesDto } from './dto/find-articles.dto';
import { ArticleResponseWrapperDto } from './dto/article.response.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ApiOperationDecorator } from '@nnpp/decorators';
import { ArticlesResponseWrapperDto } from './dto/articles.response.dto';

@ApiTags('Article')
@ApiBearerAuth()
@Controller('articles')
export class ArticleController {
  constructor(private articleService: ArticleService) {}

  @ApiOperationDecorator({
    operationId: 'createArticle',
    summary: 'Create a new article',
    description: 'Create a new article',
    type: ArticleResponseWrapperDto,
  })
  @Post()
  async createArticle(
    @Identity() user: User,
    @Body() data: RequestCreateArticleDto,
  ) {
    const article = await this.articleService.createArticle(
      user.id,
      data.article,
    );

    return new ArticleResponseWrapperDto(article);
  }

  @ApiOperationDecorator({
    operationId: 'getArticles',
    summary: 'Get articles',
    description: 'Get articles',
    type: ArticlesResponseWrapperDto,
  })
  @Get()
  async findArticles(@Query() data: FindArticlesDto) {
    const articles = await this.articleService.findArticles(data);
    return new ArticlesResponseWrapperDto(articles);
  }
}
