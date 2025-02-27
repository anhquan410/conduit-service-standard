import { NestFactory } from '@nestjs/core';
import { SerializeInterceptor } from '@nnpp/interceptors';
import { setupApiServer } from '@nnpp/setup/setup-api-server';
import { AppModule } from './app.module';
import { config } from './config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalInterceptors(new SerializeInterceptor());

  await setupApiServer({
    app,
    appConfig: {
      appName: config.APP_NAME,
      appPort: config.APP_PORT,
      globalPrefix: 'api',
    },
    swaggerConfig: {
      title: 'Conduit APIs',
      description: 'Conduit API description',
      version: '1.0',
    },
  });
}
bootstrap();
