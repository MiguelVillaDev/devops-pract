import { Injectable } from '@nestjs/common';
import { UserData } from './interfaces.js';
import { userData } from './data.js';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hola mundo!';
  }

  getAllUsers(): Array<UserData> {
    return userData;
  }
}
