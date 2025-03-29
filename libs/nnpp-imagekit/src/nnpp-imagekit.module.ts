import { Module, DynamicModule, Global } from '@nestjs/common';
import ImageKit from 'imagekit';
import { NnppImagekitService } from './nnpp-imagekit.service';

export interface NnppImageKitModuleOptions {
  publicKey: string;
  privateKey: string;
  urlEndpoint: string;
}

@Global()
@Module({})
export class NnppImageKitModule {
  static forRoot(options: NnppImageKitModuleOptions): DynamicModule {
    const imageKitProvider = {
      provide: 'IMAGEKIT',
      useValue: new ImageKit({
        publicKey: options.publicKey,
        privateKey: options.privateKey,
        urlEndpoint: options.urlEndpoint,
      }),
    };

    return {
      module: NnppImageKitModule,
      providers: [imageKitProvider, NnppImagekitService],
      exports: [NnppImagekitService],
    };
  }

  static forRootAsync(optionsProvider: {
    useFactory: (
      ...args: any[]
    ) => Promise<NnppImageKitModuleOptions> | NnppImageKitModuleOptions;
    inject?: any[];
  }): DynamicModule {
    const imageKitProvider = {
      provide: 'IMAGEKIT',
      useFactory: async (...args: any[]) => {
        const options = await optionsProvider.useFactory(...args);
        return new ImageKit(options);
      },
      inject: optionsProvider.inject || [],
    };

    return {
      module: NnppImageKitModule,
      providers: [imageKitProvider, NnppImagekitService],
      exports: [NnppImagekitService],
    };
  }
}
