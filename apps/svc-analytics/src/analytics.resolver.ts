import { Resolver, Query, Subscription, ObjectType, Field, Int } from '@nestjs/graphql';
import { Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { Redis } from 'ioredis';
import { PubSub } from 'graphql-subscriptions';

const pubSub = new PubSub();
const redisSubscriber = new Redis({ host: process.env.REDIS_HOST || 'localhost' });

redisSubscriber.subscribe('analytics_updates');
redisSubscriber.on('message', (channel, message) => {
  if (channel === 'analytics_updates') {
    pubSub.publish('analyticsUpdated', { analyticsUpdated: JSON.parse(message) });
  }
});

@ObjectType()
export class Analytics {
  @Field(() => Int)
  totalLikes: number;

  @Field(() => String)
  lastLikedPlane: string;

  @Field(() => Int)
  uniquePlanesLiked: number;
}

@Resolver(() => Analytics)
export class AnalyticsResolver {
  constructor(@Inject('ANALYTICS_SERVICE') private readonly client: ClientProxy) {}

  @Query(() => Analytics)
  async getAnalytics() {
    // Envoie un message au service Analytics via Redis et attend la réponse
    return firstValueFrom(this.client.send('get_analytics', {}));
  }

  @Subscription(() => Analytics)
  analyticsUpdated() {
    return pubSub.asyncIterableIterator('analyticsUpdated');
  }
}