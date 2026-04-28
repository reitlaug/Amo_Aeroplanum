import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 1. Écouteur Redis (Pub/Sub pour les likes)
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.REDIS,
    options: {host: process.env.REDIS_HOST || 'localhost', port: 6379 },
  });

  // 2. Serveur gRPC (Pour répondre à l'API Gateway)
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.GRPC,
    options: {
      package: 'ranking',
      protoPath: join(process.cwd(), 'libs/proto/ranking.proto'),
      url: '0.0.0.0:50052', // Port 50052 pour le Ranking
    },
  });

  await app.startAllMicroservices();
  console.log('[SVC-RANKING] Service démarré et en écoute (Redis Pub/Sub + gRPC sur 0.0.0.0:50052)');
}
bootstrap();