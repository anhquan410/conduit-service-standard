import { DatabaseService } from '@nnpp/database';
import { ArticleController } from './article.controller';
import { ArticleService } from './article.service';
import { FindArticlesDto } from './dto/find-articles.dto';
import { Test } from '@nestjs/testing';

describe('ArticleController', () => {
  let articleController: ArticleController;
  let articleService: ArticleService;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [ArticleController],
      providers: [
        ArticleService,
        {
          provide: DatabaseService,
          useValue: {},
        },
      ],
    }).compile();

    articleService = moduleRef.get<ArticleService>(ArticleService);
    articleController = moduleRef.get<ArticleController>(ArticleController);
  });

  it('should be defined', () => {
    expect(articleController).toBeDefined();
  });

  describe('getArticles', () => {
    it('should return empty response', async () => {
      jest.spyOn(articleService, 'findArticles').mockResolvedValue([]);

      const result = await articleController.findArticles(
        {} as FindArticlesDto,
      );
      expect(articleService.findArticles).toHaveBeenCalledWith({});
      expect(result).toEqual({
        articles: [],
        articlesCount: 0,
      });
    });
  });

  it('should return articles', async () => {
    const mockArticles = [
      {
        id: 1,
        title: 'Article 1',
        description: 'Description 1',
        body: 'Body 1',
        tagList: [],
        createdAt: '2025-03-29T03:18:45.687Z',
        updatedAt: '2025-03-29T03:18:45.687Z',
        authorId: 1,
        favoritesCount: 0,
        favorited: false,
        author: {
          id: 1,
          email: '',
          password: '',
          username: 'author1',
          bio: 'Bio 1',
          image: 'Image 1',
          following: false,
          demo: false,
        },
      },
    ] as unknown as any[];

    jest.spyOn(articleService, 'findArticles').mockResolvedValue(mockArticles);

    const result = await articleController.findArticles({} as FindArticlesDto);
    expect(articleService.findArticles).toHaveBeenCalledWith({});
    expect(result).toEqual({
      articles: [
        {
          article: {
            title: 'Article 1',
            description: 'Description 1',
            body: 'Body 1',
            tagList: [],
            createdAt: '2025-03-29T03:18:45.687Z',
            updatedAt: '2025-03-29T03:18:45.687Z',
            favoritesCount: 0,
            author: {
              username: 'author1',
              bio: 'Bio 1',
              image: 'Image 1',
            },
          },
        },
      ],
      articlesCount: 1,
    });
  });
});
