import { Injectable } from '@nestjs/common';
import { HelloService } from '../hello/hello.service';

@Injectable()
export class UserService {
  //injecting service from other module
  //hello module must export hello service
  //user module must import hello module
  constructor(private readonly helloService: HelloService) {}

  getAllUsers() {
    return [
      { id: 1, name: 'John Doe' },
      { id: 2, name: 'Jane Wick' },
      { id: 3, name: 'Jack Sparrow' },
    ];
  }

  getUserById(id: number) {
    const user = this.getAllUsers().find((user) => user.id === id);
    return user;
  }

  getWelcomeMessage(userId: number) {
    const user = this.getUserById(userId);
    if (user) {
      return this.helloService.getHelloWithName(user.name);
    } else {
      return 'User not found';
    }
  }
}
