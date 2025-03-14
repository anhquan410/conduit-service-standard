import { Body, Controller, Get, Post } from '@nestjs/common';
import { ArticleService } from './article.service';
import { RequestCreateArticleDto } from './dto/create-article.dto';
import { Identity } from '@nnpp/decorators/identity.decorator';
import { User } from '@prisma/client';
import { FindArticlesDto } from './dto/find-articles.dto';
import { ArticleResponseWrapperDto } from './dto/article.response.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Article')
@ApiBearerAuth()
@Controller('articles')
export class ArticleController {
  constructor(private articleService: ArticleService) {}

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

  @Get()
  async findArticles(@Body() data: FindArticlesDto) {
    return this.articleService.findArticles(data);
  }
}
