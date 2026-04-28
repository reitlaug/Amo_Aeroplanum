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
exports.PlanesResolver = void 0;
const graphql_1 = require("@nestjs/graphql");
const common_1 = require("@nestjs/common");
const plane_model_1 = require("./plane.model");
const rxjs_1 = require("rxjs");
let PlanesResolver = class PlanesResolver {
    constructor(client) {
        this.client = client;
    }
    onModuleInit() {
        this.modelsService = this.client.getService('ModelsService');
    }
    findAll() {
        return this.modelsService.FindAll({ page: 1, limit: 100 }).pipe((0, rxjs_1.map)((response) => response.planes));
    }
    likePlane(id) {
        console.log(`📡 Gateway: Mutation Like reçue pour avion #${id}`);
        return this.modelsService.LikePlane({ id });
    }
};
exports.PlanesResolver = PlanesResolver;
__decorate([
    (0, graphql_1.Query)(() => [plane_model_1.Plane], { name: 'planes' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", rxjs_1.Observable)
], PlanesResolver.prototype, "findAll", null);
__decorate([
    (0, graphql_1.Mutation)(() => plane_model_1.Plane),
    __param(0, (0, graphql_1.Args)('id', { type: () => graphql_1.Int })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", rxjs_1.Observable)
], PlanesResolver.prototype, "likePlane", null);
exports.PlanesResolver = PlanesResolver = __decorate([
    (0, graphql_1.Resolver)(() => plane_model_1.Plane),
    __param(0, (0, common_1.Inject)('MODELS_PACKAGE')),
    __metadata("design:paramtypes", [Object])
], PlanesResolver);
//# sourceMappingURL=planes.resolver.js.map