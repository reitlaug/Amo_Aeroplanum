import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.REDIS,
      options: {
        host: process.env.REDIS_HOST || 'localhost',
        port: 6379,
      },
    },
  );
  
  await app.listen();
  console.log('📊 [SVC-ANALYTICS] Microservice démarré et en écoute sur Redis.');
}
bootstrap();