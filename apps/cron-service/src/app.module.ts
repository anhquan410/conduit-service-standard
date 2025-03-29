import { Module } from '@nestjs/common';
import { JobConsumer } from './job.consumer';
import { JobProcessor } from './job.processor';

@Module({
  imports: [
    // config env
    // database
  ],
  providers: [JobConsumer, JobProcessor],
})
export class AppModule {}
