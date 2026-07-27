import {
  Controller,
  Get,
  Query,
  Param,
  Inject,
  OnModuleInit,
} from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';

import { GreetingService } from './greeting.interface';
import { UserService } from './user.interface';

@Controller()
export class AppController implements OnModuleInit {
  private greetingService!: GreetingService;
  private userService!: UserService;

  constructor(
    @Inject('GREETING_PACKAGE')
    private greetingClient: ClientGrpc,

    @Inject('USER_PACKAGE')
    private userClient: ClientGrpc,
  ) {}

  onModuleInit() {
    this.greetingService =
      this.greetingClient.getService<GreetingService>('GreetingService');

    this.userService = this.userClient.getService<UserService>('UserService');
  }

  @Get('hello')
  sayHello(@Query('name') name: string) {
    return this.greetingService.sayHello({ name });
  }

  //Greeting Service END POINT
  @Get('user/:id')
  getUser(@Param('id') id: string) {
    return this.userService.getUser({
      id: Number(id),
    });
  }

  @Get('greet-user/:id')
  greetUser(@Param('id') id: string) {
    return this.greetingService.greetUser({
      id: Number(id),
    });
  }
}
