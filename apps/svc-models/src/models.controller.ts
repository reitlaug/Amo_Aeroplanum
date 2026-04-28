import { Controller, Inject } from '@nestjs/common';
import { GrpcMethod, ClientProxy } from '@nestjs/microservices';
import { Redis } from 'ioredis';

@Controller()
export class ModelsController {
  private readonly AVIATIONSTACK_API_KEY = process.env.AVIATIONSTACK_API_KEY || 'da8018bd86239754b7ea6242a519c919';
  
  private readonly redisCache = new Redis({ host: process.env.REDIS_HOST || 'localhost' });

  constructor(@Inject('REDIS_CLIENT') private readonly redisClient: ClientProxy) {}

  @GrpcMethod('ModelsService', 'GetPlanes')
  async getPlanes(data: any) {
    console.log('[SVC-MODELS] Interrogation de l\'API AviationStack pour les modèles d\'avions...');
    
    // 1. Vérification de la présence des données dans le cache Redis
    const cached = await this.redisCache.get('planes_cache');
    if (cached) {
      console.log('[SVC-MODELS] Restitution des modèles d\'avions depuis le cache Redis.');
      return { planes: JSON.parse(cached) };
    }

    try {
      const response = await fetch(`http://api.aviationstack.com/v1/airplanes?access_key=${this.AVIATIONSTACK_API_KEY}&limit=100`);
      if (!response.ok) throw new Error(`Erreur API Aviationstack: ${response.status}`);
      
      const result = await response.json();
      
      if (result.data && result.data.length > 0) {
        const uniquePlanes = [];
        const seenModels = new Set();

        for (const plane of result.data) {
          const modelName = plane.production_line;
          // Dédoublonnage pour s'assurer de l'unicité des modèles
          if (modelName && !seenModels.has(modelName)) {
            seenModels.add(modelName);
            uniquePlanes.push(plane);
          }
        }

        const finalPlanes = uniquePlanes
          .slice(0, 20)
          .map((plane: any, index: number) => ({
            id: index + 1,
            name: plane.production_line,
            description: `Moteur: ${plane.engines_type || 'N/A'} | Type: ${plane.plane_class || 'Inconnu'}`,
            imageUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80' // Image par défaut
          }));
          
        // 2. Sauvegarde des résultats dans Redis (TTL de 24h)
        await this.redisCache.set('planes_cache', JSON.stringify(finalPlanes), 'EX', 86400);
        return { planes: finalPlanes };
      }

      // S'il n'y a pas de données valides, on déclenche l'erreur pour passer dans le catch
      throw new Error("Aucune donnée exploitable renvoyée par l'API");
      
    } catch (error) {
      console.error('[SVC-MODELS] Échec de la récupération depuis AviationStack:', error);
      
      // Mécanisme de Fallback : on renvoie des modèles mockés au lieu d'un tableau vide.
      // Cela empêche gRPC d'omettre le tableau (ce qui causait le plantage de la Gateway)
      const mockPlanes = [
        { id: 1, name: 'Boeing 747 (Mock)', description: 'Moteur: Jet | Type: Commercial', imageUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80' },
        { id: 2, name: 'Airbus A380 (Mock)', description: 'Moteur: Jet | Type: Commercial', imageUrl: 'https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?auto=format&fit=crop&w=800&q=80' },
        { id: 3, name: 'Concorde (Mock)', description: 'Moteur: Supersonique | Type: Commercial', imageUrl: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&w=800&q=80' }
      ];
      
      console.log('[SVC-MODELS] Mode Fallback activé : renvoi de modèles générés localement.');
      return { planes: mockPlanes };
    }
  }

  @GrpcMethod('ModelsService', 'LikePlane')
  async likePlane(data: { plane_id?: number; planeId?: number }) {
    const id = data.planeId || data.plane_id;
    console.log(`[SVC-MODELS] Traitement d'un like pour l'avion ID ${id}`);
    
    const cached = await this.redisCache.get('planes_cache');
    const planes = cached ? JSON.parse(cached) : [];
    const plane = planes.find((p: any) => p.id === id);
    
    if (plane) {
      // Publication de l'événement 'plane_liked' via le broker Redis
      this.redisClient.emit('plane_liked', { planeId: plane.id, planeName: plane.name, likes: 1 });
      return { success: true, message: `Avion ${plane.name} liké !` };
    }
    return { success: false, message: 'Avion introuvable' };
  }
}