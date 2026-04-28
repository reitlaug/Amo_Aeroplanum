import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { ModelsResolver } from './models.resolver';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'MODELS_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'models',
          protoPath: join(process.cwd(), 'libs/proto/models.proto'),
          url: process.env.MODELS_URL || 'localhost:50051',
        },
      },
    ]),
  ],
  providers: [ModelsResolver],
})
export class ModelsModule {}