"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModelsController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
let ModelsController = class ModelsController {
    constructor(redisClient) {
        this.redisClient = redisClient;
        this.planes = [
            { id: 1, name: 'Spitfire', description: 'Légendaire chasseur britannique', category: 'Warbird', likes: 120 },
            { id: 2, name: 'Concorde', description: 'Supersonique franco-britannique', category: 'Passenger', likes: 300 },
            { id: 3, name: 'F-22 Raptor', description: 'Chasseur furtif moderne', category: 'Military', likes: 50 },
        ];
    }
    findAll(data) {
        console.log('📥 Réception appel gRPC: FindAll');
        return { planes: this.planes };
    }
    findOne(data) {
        console.log(`📥 Réception appel gRPC: FindOne pour ID ${data.id}`);
        return this.planes.find(p => p.id === data.id) || { id: 0, name: 'Inconnu', description: '', category: '', likes: 0 };
    }
    likePlane(data) {
        const plane = this.planes.find(p => p.id === data.id);
        if (plane) {
            plane.likes++;
            console.log(`❤️  Like ajouté sur ${plane.name}. Nouveau total: ${plane.likes}`);
            this.redisClient.emit('plane_liked', { planeId: plane.id, planeName: plane.name, likes: plane.likes });
            return plane;
        }
        return { id: 0, name: 'Inconnu', description: '', category: '', likes: 0 };
    }
};
exports.ModelsController = ModelsController;
__decorate([
    (0, microservices_1.GrpcMethod)('ModelsService', 'FindAll'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Object)
], ModelsController.prototype, "findAll", null);
__decorate([
    (0, microservices_1.GrpcMethod)('ModelsService', 'FindOne'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Object)
], ModelsController.prototype, "findOne", null);
__decorate([
    (0, microservices_1.GrpcMethod)('ModelsService', 'LikePlane'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Object)
], ModelsController.prototype, "likePlane", null);
exports.ModelsController = ModelsController = __decorate([
    (0, common_1.Controller)(),
    __param(0, (0, common_1.Inject)('REDIS_CLIENT')),
    __metadata("design:paramtypes", [microservices_1.ClientProxy])
], ModelsController);
//# sourceMappingURL=models.controller.js.map