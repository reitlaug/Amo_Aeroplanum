import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
    transport: Transport.GRPC,
    options: {
      package: 'models',
      protoPath: join(process.cwd(), 'libs/proto/models.proto'),
      url: '0.0.0.0:50051',
    },
  });

  await app.listen();
  console.log('[SVC-MODELS] Service démarré et en écoute (gRPC sur 0.0.0.0:50051)');
}
bootstrap();