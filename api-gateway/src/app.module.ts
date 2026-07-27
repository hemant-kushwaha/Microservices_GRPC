import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';

import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'GREETING_PACKAGE',

        transport: Transport.GRPC,

        options: {
          package: 'greeting',

          protoPath: join(__dirname, '../proto/greeting.proto'),

          url: 'localhost:50051',
        },
      },
      {
        name: 'USER_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'user',
          protoPath: join(__dirname, '../../user/proto/user.proto'),
          url: 'localhost:50052',
        },
      },
    ]),
  ],

  controllers: [AppController],

  providers: [AppService],
})
export class AppModule {}
