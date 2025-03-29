import { Inject, Injectable } from '@nestjs/common';
import ImageKit from 'imagekit';

@Injectable()
export class NnppImagekitService {
  constructor(@Inject('IMAGEKIT') private readonly imageKit: ImageKit) {}

  // root/avatars/user.png
  getAuthenticationParameters() {
    return this.imageKit.getAuthenticationParameters();
  }
}
