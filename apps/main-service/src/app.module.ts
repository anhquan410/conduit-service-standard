import { NnppImageKitModule } from './../../../libs/nnpp-imagekit/src/nnpp-imagekit.module';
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

    NnppImageKitModule.forRoot({
      publicKey: config.imagekit.publicKey,
      privateKey: config.imagekit.privateKey,
      urlEndpoint: config.imagekit.urlEndpoint,
    }),

    DomainModule,
  ],
})
export class AppModule {}
