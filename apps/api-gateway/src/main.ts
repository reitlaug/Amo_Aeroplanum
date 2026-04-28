import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as express from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Correction pour Apollo Server 4 : on force le parsing JSON globalement
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Active CORS pour que le Front-end (React) puisse nous appeler
  app.enableCors();
  
  await app.listen(3000);
  console.log(`🚀 API Gateway lancée sur : http://localhost:3000/graphql`);
}
bootstrap();
