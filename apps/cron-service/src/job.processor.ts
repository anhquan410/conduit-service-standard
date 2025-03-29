import { Injectable } from '@nestjs/common';

@Injectable()
export class JobProcessor {
  constructor() {
    console.log('JobProcessor instantiated');
  }

  processStart() {
    console.log('Processing start message');
  }

  processEnd() {
    console.log('Processing end message');
  }
}
