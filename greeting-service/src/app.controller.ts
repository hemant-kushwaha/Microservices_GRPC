import { Controller, Inject, OnModuleInit } from '@nestjs/common';
import * as microservices from '@nestjs/microservices';
import { lastValueFrom } from 'rxjs';

import { UserService } from './user.interface';

@Controller()
export class AppController implements OnModuleInit {
  private userService!: UserService;

  constructor(
    @Inject('USER_PACKAGE')
    private userClient: microservices.ClientGrpc,
  ) {}

  onModuleInit() {
    this.userService = this.userClient.getService<UserService>('UserService');
  }

  @microservices.GrpcMethod('GreetingService', 'SayHello')
  sayHello(data: { name: string }) {
    return {
      message: `Hello ${data.name} 👋`,
    };
  }

  @microservices.GrpcMethod('GreetingService', 'GreetUser')
  async greetUser(data: { id: number }) {
    const user = await lastValueFrom(
      this.userService.getUser({
        id: data.id,
      }),
    );

    return {
      message: `Hello ${user.name}`,
    };
  }
}
