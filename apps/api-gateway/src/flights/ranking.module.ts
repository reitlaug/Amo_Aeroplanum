import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { RankingResolver } from './ranking.resolver';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'RANKING_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'ranking',
          protoPath: join(process.cwd(), 'libs/proto/ranking.proto'),
          url: process.env.RANKING_URL || 'localhost:50052', // Port de svc-ranking
        },
      },
    ]),
  ],
  providers: [RankingResolver],
})
export class RankingModule {}