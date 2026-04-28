import { Controller } from '@nestjs/common';
import { EventPattern, Payload, GrpcMethod } from '@nestjs/microservices';
import Redis from 'ioredis';

@Controller()
export class RankingController {
  private readonly redis: Redis;

  constructor() {
    // Connexion directe à Redis pour manipuler les Sorted Sets (Classement)
    this.redis = new Redis({ host: process.env.REDIS_HOST || 'localhost', port: 6379 });
  }

  @EventPattern('plane_liked')
  async handlePlaneLiked(@Payload() data: { planeId: number; planeName: string; likes: number }) {
    console.log(`🏆 SVC-RANKING : Reçu nouveau like pour ${data.planeName} (ID: ${data.planeId})`);
    // On incrémente le score de l'avion dans un Sorted Set Redis
    await this.redis.zincrby('planes_ranking', 1, JSON.stringify({ id: data.planeId, name: data.planeName }));

    // 🚀 On récupère le nouveau classement et on le publie sur un canal Redis
    const updatedRanking = await this.getTopPlanes({});
    await this.redis.publish('ranking_updates', JSON.stringify(updatedRanking.planes));
  }

  @GrpcMethod('RankingService', 'GetTopPlanes')
  async getTopPlanes(data: any) {
    console.log('🏆 SVC-RANKING : Demande du classement reçue via gRPC');
    // Récupère le top 10 des avions avec leurs scores
    const topPlanes = await this.redis.zrevrange('planes_ranking', 0, 9, 'WITHSCORES');
    
    const planes = [];
    for (let i = 0; i < topPlanes.length; i += 2) {
      const planeData = JSON.parse(topPlanes[i]);
      const score = parseInt(topPlanes[i + 1], 10);
      planes.push({ plane_id: planeData.id, planeId: planeData.id, name: planeData.name, score });
    }

    return { planes };
  }
}