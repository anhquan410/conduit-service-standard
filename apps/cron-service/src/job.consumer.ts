import { JobProcessor } from './job.processor';
import { Injectable } from '@nestjs/common';

@Injectable()
export class JobConsumer {
  constructor(private jobProcessor: JobProcessor) {}

  consume(parsedMessage: any) {
    if (parsedMessage.type === 'start') {
      this.jobProcessor.processStart();
    }

    if (parsedMessage.type === 'end') {
      this.jobProcessor.processEnd();
    }
  }
}
