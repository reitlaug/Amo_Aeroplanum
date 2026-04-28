import { Controller } from '@nestjs/common';
import { EventPattern, MessagePattern, Payload } from '@nestjs/microservices';
import { Redis } from 'ioredis';

// Définition de la structure attendue du payload
interface PlaneLikedPayload {
  planeId: number;
  planeName: string;
  likes: number;
}

@Controller()
export class AnalyticsController {
  // On utilise Redis pour stocker nos compteurs d'analytiques en mémoire
  private readonly redis = new Redis({ host: process.env.REDIS_HOST || 'localhost' });
  
  @EventPattern('plane_liked')
  async handlePlaneLiked(@Payload() data: PlaneLikedPayload) {
    console.log('📊 [SVC-ANALYTICS] Événement capté !');
    console.log(`   -> Ajout d'une ligne d'analytique pour le modèle : ${data.planeName} (ID: ${data.planeId})`);
    
    // Incrémente un compteur global dans Redis à chaque like reçu
    await this.redis.incr('analytics_total_likes');
    
    // Sauvegarde le nom du dernier avion liké
    await this.redis.set('analytics_last_liked_plane', data.planeName);
    
    // Ajoute l'ID dans un Set Redis (qui ignore automatiquement les doublons)
    await this.redis.sadd('analytics_unique_planes', data.planeId);

    // 🚀 PUBLIE LES NOUVELLES STATS SUR UN CANAL REDIS
    const stats = await this.getAnalytics();
    await this.redis.publish('analytics_updates', JSON.stringify(stats));
  }

  // Expose un point d'accès pour que l'API Gateway puisse récupérer les statistiques
  @MessagePattern('get_analytics')
  async getAnalytics() {
    const totalLikes = await this.redis.get('analytics_total_likes');
    const lastLikedPlane = await this.redis.get('analytics_last_liked_plane') || 'Aucun';
    const uniquePlanesLiked = await this.redis.scard('analytics_unique_planes');
    return { totalLikes: parseInt(totalLikes || '0', 10), lastLikedPlane, uniquePlanesLiked };
  }
}