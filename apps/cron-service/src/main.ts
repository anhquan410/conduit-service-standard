import { NestFactory } from '@nestjs/core';
import { JobConsumer } from './job.consumer';
import { AppModule } from './app.module';

// railway cron
async function bootstrap(message: string) {
  // context, message

  const app = await NestFactory.create(AppModule);
  const jobConsumer = app.get(JobConsumer);

  const parsedMessage = JSON.parse(message);

  jobConsumer.consume(parsedMessage);
}

const input = JSON.stringify({ type: 'start' });
bootstrap(input);
