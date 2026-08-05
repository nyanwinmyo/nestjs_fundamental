import { Injectable } from '@nestjs/common';

//business logic
//post

@Injectable()
export class HelloService {
  getHello(): string {
    return 'Hello Nest JS!!';
  }

  getHelloWithName(name: string): string {
    return `Hello ${name}!`;
  }
}
