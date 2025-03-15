import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from '@nnpp/database';
import { config, validate } from './config';
import { DomainModule } from './domain/domain.module';
import { NNPPPostmarkModule } from '@nnpp/nnpp-postmark';

@Module({
  imports: [
    ConfigModule.forRoot({
      validate,
    }),

    DatabaseModule.forRoot({
      dbUsername: config.db.username,
      dbPassword: config.db.password,
      dbHost: config.db.host,
      dbPort: config.db.port,
      dbName: config.db.name,
    }),

    NNPPPostmarkModule.forRoot({
      apiToken: config.postmark.apiToken,
    }),

    DomainModule,
  ],
})
export class AppModule {}
