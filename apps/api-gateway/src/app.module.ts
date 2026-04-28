import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default'; 

import { FlightsModule } from './flights/flights.module';
import { ModelsModule } from '../models.module';
import { RankingModule } from './flights/ranking.module';
import { AnalyticsModule } from '../../svc-analytics/src/analytics.module';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'apps/api-gateway/src/schema.gql'),
      sortSchema: true,
      playground: false,
      plugins: [ApolloServerPluginLandingPageLocalDefault()],
      subscriptions: {
        'graphql-ws': true,
      },
    }),
    FlightsModule,
    ModelsModule,
    RankingModule,
    AnalyticsModule,
  ],
})
export class AppModule {}