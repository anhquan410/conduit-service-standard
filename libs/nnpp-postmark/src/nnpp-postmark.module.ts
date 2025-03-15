import {
  DynamicModule,
  Global,
  Module,
  ModuleMetadata,
  Provider,
} from '@nestjs/common';
import { Client } from 'postmark';
import { NNPPPostmarkService } from './nnpp-postmark.service';

export interface PostmarkModuleOptions {
  apiToken: string;
}

export interface PostmarkModuleAsyncOptions
  extends Pick<ModuleMetadata, 'imports'> {
  useFactory: (
    ...args: any[]
  ) => Promise<PostmarkModuleOptions> | PostmarkModuleOptions;
  inject?: any[];
}

@Global()
@Module({})
export class NNPPPostmarkModule {
  static forRoot(options: PostmarkModuleOptions): DynamicModule {
    const postmarkProvider: Provider = {
      provide: 'POSTMARK_CLIENT',
      useValue: new Client(options.apiToken),
    };

    return {
      module: NNPPPostmarkModule,
      providers: [postmarkProvider, NNPPPostmarkService],
      exports: [NNPPPostmarkService],
    };
  }

  static forRootAsync(options: PostmarkModuleAsyncOptions): DynamicModule {
    const asyncProviders: Provider[] = [
      {
        provide: 'POSTMARK_OPTIONS',
        useFactory: options.useFactory,
        inject: options.inject || [],
      },
      {
        provide: 'POSTMARK_CLIENT',
        useFactory: (options: PostmarkModuleOptions) => {
          return new Client(options.apiToken);
        },
        inject: ['POSTMARK_OPTIONS'],
      },
    ];

    return {
      module: NNPPPostmarkModule,
      imports: options.imports || [],
      providers: [...asyncProviders, NNPPPostmarkService],
      exports: [NNPPPostmarkService],
    };
  }
}
