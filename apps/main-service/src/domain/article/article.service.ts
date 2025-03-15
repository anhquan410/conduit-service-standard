import { Injectable, UnprocessableEntityException } from '@nestjs/common';
import { DatabaseService } from '@nnpp/database';
import { Article, Prisma } from '@prisma/client';
import slugify from 'slugify';
import { CreateArticleDto } from './dto/create-article.dto';
import { FindArticlesDto } from './dto/find-articles.dto';

@Injectable()
export class ArticleService {
  constructor(private databaseService: DatabaseService) {}

  // Date.now()
  // title => slug => 1,2,3;
  // table: sequence id, sequence

  private generateSlug = (title: string): string => {
    return slugify(title + '-' + Date.now());
  };

  async createArticle(
    userId: number,
    data: CreateArticleDto,
  ): Promise<
    Prisma.ArticleGetPayload<{
      include: {
        author: true;
        tagList: true;
      };
    }>
  > {
    const slug = this.generateSlug(data.title);
    const existingArticle = await this.findArticleBySlug(slug);
    if (existingArticle) {
      throw new UnprocessableEntityException(
        'Article with this title already exists',
      );
    }

    const article = await this.databaseService.article.create({
      data: {
        authorId: userId,
        title: data.title,
        slug,
        description: data.description,
        body: data.body,
        tagList: {
          connectOrCreate: data.tagList.map((name) => ({
            where: { name },
            create: { name },
          })),
        },
      },
      include: {
        author: true,
        tagList: true,
      },
    });

    return article;
  }

  async findArticleBySlug(slug: string): Promise<Article> {
    return this.databaseService.article.findUnique({
      where: { slug },
    });
  }

  async findArticles(query: FindArticlesDto): Promise<
    Prisma.ArticleGetPayload<{
      include: {
        author: true;
        tagList: true;
      };
    }>[]
  > {
    return this.databaseService.article.findMany({
      where: {
        AND: [
          query.tag ? { tagList: { some: { name: query.tag } } } : {},
          query.author ? { author: { username: query.author } } : {},
          query.favorited
            ? { favoritedBy: { some: { username: query.favorited } } }
            : {},
        ],
      },
      take: query.limit,
      skip: query.offset,
      include: {
        author: true,
        tagList: true,
      },
    });
  }
}
