import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';

@Controller()
export class AppController {
  @GrpcMethod('UserService', 'GetUser')
  getUser(data: { id: number }) {
    console.log(data);

    return {
      id: data.id,
      name: 'Hemant',
      email: 'hemant@gmail.com',
    };
  }
}
